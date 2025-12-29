import GoldConverter from '@/components/GoldConverter';
import TradingViewWidget from '@/components/TradingViewWidget';
import { getExchangeRate } from '@/lib/api';

export default async function Home() {
  const { rate: exchangeRate, date } = await getExchangeRate();

  return (
    <main className="container mx-auto px-4 py-8 max-w-7xl">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 pb-4 border-b border-border relative">
        <div className="mb-4 md:mb-0">
          <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[var(--gold-light)] to-[var(--gold-primary)] mb-1">
            Gold Price Converter
          </h1>
          <p className="text-muted-foreground text-sm">
            Real-time International to Domestic (AU9999) Conversion
          </p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full text-primary font-semibold text-sm">
          <span>USD/CNY</span>
          <span>{exchangeRate}</span>
          {date && <span className="text-xs opacity-70 ml-1 font-normal">({date})</span>}
        </div>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-8">
        <section>
          <GoldConverter exchangeRate={exchangeRate} />
        </section>
        
        <section className="min-h-[600px]">
          <TradingViewWidget />
        </section>
      </div>
    </main>
  );
}
