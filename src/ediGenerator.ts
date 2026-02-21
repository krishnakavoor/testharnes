import { getPerson, getAddress } from './utils/fakeData';

// Simple X12-like EDI invoice generator (string output)
// Uses '*' as element separator and '~' as segment terminator

export interface InvoiceItem {
  id: string;
  qty: number;
  price: number;
  desc?: string;
}

export interface GenerateOptions {
  invoiceNumber?: string;
  items?: InvoiceItem[];
  senderId?: string;
  receiverId?: string;
}

const pad = (s: string | number, len = 9) => String(s).padStart(len, '0');

export const generateInvoiceEDI = (opts: GenerateOptions = {}): string => {
  const elementSep = '*';
  const segTerm = '~';

  const invoiceNumber = opts.invoiceNumber || `INV${Date.now()}`;
  const sender = opts.senderId || 'SENDERID';
  const receiver = opts.receiverId || 'RECEIVER';
  const items = opts.items && opts.items.length ? opts.items : [
    { id: 'ITEM1', qty: 1, price: 100.0, desc: 'Sample Item' }
  ];

  const now = new Date();
  const date = `${now.getFullYear().toString().slice(2)}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`; // YYMMDD
  const time = `${String(now.getHours()).padStart(2,'0')}${String(now.getMinutes()).padStart(2,'0')}`; // HHMM

  const isa = [
    'ISA',
    '00', pad(''),
    '00', pad(''),
    'ZZ', sender.padEnd(15,' '),
    'ZZ', receiver.padEnd(15,' '),
    date, time,
    'U', '00401',
    pad(1),
    '0', 'P', '>'
  ].join(elementSep) + segTerm;

  const gs = ['GS','IN',sender,receiver,`${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`,time,'1','X','004010'].join(elementSep) + segTerm;

  const st = ['ST','810','0001'].join(elementSep) + segTerm;

  const big = ['BIG', invoiceNumber, '', `${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}`].join(elementSep) + segTerm;

  const buyer = getPerson();
  const billToN1 = ['N1','BT', buyer.name].join(elementSep) + segTerm;
  const billToN3 = ['N3', buyer.address.street].join(elementSep) + segTerm;
  const billToN4 = ['N4', buyer.address.city, buyer.address.state, buyer.address.zip].join(elementSep) + segTerm;

  // Line items
  const it1Segments = items.map((it, idx) => {
    const lineNum = String(idx + 1);
    const unitPrice = (it.price).toFixed(2);
    const qty = String(it.qty);
    return ['IT1', lineNum, qty, 'EA', unitPrice, 'BP', it.id, 'PD', (it.desc || '')].join(elementSep) + segTerm;
  }).join('\n');

  const totalAmount = items.reduce((s, it) => s + (it.qty * it.price), 0).toFixed(2);
  const tds = ['TDS', String(Math.round(Number(totalAmount) * 100))].join(elementSep) + segTerm; // cents

  const seCount = 4 + items.length; // approximate segments inside ST..SE
  const se = ['SE', String(seCount), '0001'].join(elementSep) + segTerm;
  const ge = ['GE','1','1'].join(elementSep) + segTerm;
  const iea = ['IEA','1','000000001'].join(elementSep) + segTerm;

  const segments = [isa, gs, st, big, billToN1, billToN3, billToN4, it1Segments, tds, se, ge, iea].join('\n');

  return segments;
};
