export interface ExchangeRateData {
  rate: number;
  date: string | null;
}

interface ExchangeRateApiResponse {
  provider: string;
  base: string;
  date: string;
  rates: {
    CNY: number;
    [key: string]: number;
  };
}

export async function getExchangeRate(): Promise<ExchangeRateData> {
  try {
    const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD', {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    
    if (!res.ok) {
        // Log the status for debugging
      console.error(`API responded with status: ${res.status}`);
      throw new Error(`Failed to fetch rates: ${res.statusText}`);
    }

    const data: ExchangeRateApiResponse = await res.json();
    
    return {
      rate: data.rates.CNY,
      date: data.date
    };
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    // Graceful fallback
    return {
      rate: 7.25,
      date: null
    };
  }
}
