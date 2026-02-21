import { generateInvoiceEDI } from '../src/ediGenerator';

describe('EDI Generator', () => {
  it('generates a basic invoice EDI string containing expected segments', () => {
    const edi = generateInvoiceEDI({ invoiceNumber: 'INV-12345', items: [{ id: 'X1', qty: 2, price: 10.5, desc: 'Widget' }] });

    expect(typeof edi).toBe('string');
    expect(edi).toContain('ISA');
    expect(edi).toContain('GS');
    expect(edi).toContain('ST');
    expect(edi).toContain('SE');
    expect(edi).toContain('BIG');
    expect(edi).toContain('INV-12345');
    expect(edi).toMatch(/IT1\*/);
  });
});
