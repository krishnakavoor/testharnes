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
export declare const generateInvoiceEDI: (opts?: GenerateOptions) => string;
//# sourceMappingURL=ediGenerator.d.ts.map