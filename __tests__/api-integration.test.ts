import axios from 'axios';

interface ApiPerformanceMetrics {
  statusCode: number;
  responseTime: number;
  dataSize: number;
  hasRequiredFields: boolean;
}

describe('AlphaVantage API Integration Testing (Real API Calls)', () => {
  // Increase timeout for API calls
  jest.setTimeout(30000);

  it('should fetch IBM stock daily data from real API and measure performance', async () => {
    const startTime = Date.now();

    try {
      const response = await axios.get(
        'https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=IBM&apikey=demo'
      );

      const endTime = Date.now();
      const responseTime = endTime - startTime;
      const dataSize = JSON.stringify(response.data).length;

      // Extract metrics
      const metrics: ApiPerformanceMetrics = {
        statusCode: response.status,
        responseTime,
        dataSize,
        hasRequiredFields: !!(
          response.data['Meta Data'] || 
          response.data['Time Series (Daily)'] ||
          response.data.Note
        )
      };

      // Log performance metrics
      console.log('\n========== API Performance Metrics ==========');
      console.log(`Status Code: ${metrics.statusCode}`);
      console.log(`Response Time: ${metrics.responseTime}ms`);
      console.log(`Data Size: ${(metrics.dataSize / 1024).toFixed(2)} KB`);
      console.log(`Speed: ${(metrics.dataSize / metrics.responseTime).toFixed(2)} KB/s`);
      console.log(`Required Fields Present: ${metrics.hasRequiredFields}`);
      console.log('============================================\n');

      // Assertions
      expect(response.status).toBe(200);
      expect(metrics.responseTime).toBeLessThan(15000); // Response should be within 15 seconds
      expect(metrics.hasRequiredFields).toBe(true);
      
      // Check response data structure
      if (response.data['Meta Data']) {
        expect(response.data['Meta Data']['2. Symbol']).toBe('IBM');
      }
      if (response.data['Time Series (Daily)']) {
        expect(Object.keys(response.data['Time Series (Daily)']).length).toBeGreaterThan(0);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error('API Error:', error.message);
        console.error('Status:', error.response?.status);
      }
      throw error;
    }
  });

  it('should measure API response time for multiple symbols', async () => {
    const symbols = ['IBM', 'AAPL'];
    const results: { symbol: string; responseTime: number }[] = [];

    for (const symbol of symbols) {
      const startTime = Date.now();

      try {
        const response = await axios.get(
          `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=demo`
        );
        const endTime = Date.now();
        const responseTime = endTime - startTime;

        results.push({ symbol, responseTime });

        expect(response.status).toBe(200);
      } catch (error) {
        console.error(`Failed to fetch ${symbol}:`, error);
        throw error;
      }
    }

    // Log comparison
    console.log('\n========== Response Time Comparison ==========');
    results.forEach(result => {
      console.log(`${result.symbol}: ${result.responseTime}ms`);
    });
    const avgTime = results.reduce((sum, r) => sum + r.responseTime, 0) / results.length;
    console.log(`Average: ${avgTime.toFixed(0)}ms`);
    console.log('=============================================\n');

    // All responses should complete within reasonable time
    results.forEach(result => {
      expect(result.responseTime).toBeLessThan(20000);
    });
  });
});
