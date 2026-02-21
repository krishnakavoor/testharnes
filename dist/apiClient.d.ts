export interface StockData {
    [date: string]: {
        [key: string]: string;
    };
}
export interface AlphaVantageResponse {
    'Meta Data'?: {
        [key: string]: string;
    };
    'Time Series (Daily)'?: StockData;
    Error?: string;
}
export declare const fetchStockData: (symbol: string, apiKey?: string) => Promise<AlphaVantageResponse>;
//# sourceMappingURL=apiClient.d.ts.map