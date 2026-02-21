"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchStockData = void 0;
const axios_1 = __importDefault(require("axios"));
const fetchStockData = async (symbol, apiKey = 'demo') => {
    try {
        const response = await axios_1.default.get('https://www.alphavantage.co/query', {
            params: {
                function: 'TIME_SERIES_DAILY',
                symbol,
                apikey: apiKey
            }
        });
        return response.data;
    }
    catch (error) {
        throw new Error(`Failed to fetch stock data: ${error}`);
    }
};
exports.fetchStockData = fetchStockData;
//# sourceMappingURL=apiClient.js.map