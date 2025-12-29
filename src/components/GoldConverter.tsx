'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface GoldConverterProps {
  exchangeRate: number;
}

export default function GoldConverter({ exchangeRate }: GoldConverterProps) {
  const [intlPrice, setIntlPrice] = useState<string>('2650'); // Default approx value
  const [domesticPrice, setDomesticPrice] = useState<string>('0');

  // Load from localStorage on mount
  useEffect(() => {
    const savedPrice = localStorage.getItem('gold_intl_price');
    if (savedPrice) {
      setIntlPrice(savedPrice);
    }
  }, []);

  // Save to localStorage when changed
  useEffect(() => {
    localStorage.setItem('gold_intl_price', intlPrice);
  }, [intlPrice]);

  useEffect(() => {
    const price = parseFloat(intlPrice);
    
    if (!isNaN(price) && !isNaN(exchangeRate)) {
      // Formula: (International Price / 31.1034768) * Exchange Rate
      const ozToGrams = 31.1034768;
      const result = (price / ozToGrams) * exchangeRate;
      setDomesticPrice(result.toFixed(2));
    } else {
      setDomesticPrice('---');
    }
  }, [intlPrice, exchangeRate]);

  return (
    <Card className="w-full h-full bg-card border-border shadow-md">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">
          Price Converter
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="intl-price" className="text-muted-foreground">
            International Gold Price (USD/oz)
          </Label>
          <Input
            id="intl-price"
            type="number"
            value={intlPrice}
            onChange={(e) => setIntlPrice(e.target.value)}
            placeholder="e.g. 2000"
            className="bg-background border-border"
          />
        </div>

        <div 
          className="relative mt-8 p-6 rounded-xl border border-primary/50 bg-gradient-to-br from-primary/10 to-background text-center cursor-help group transition-all hover:bg-primary/15"
          title={`Formula: (${intlPrice || 'Price'} / 31.1035) * ${exchangeRate}`}
        >
           {/* Tooltip simulation using group-hover if title isn't enough, but title is requested. 
               We can also add a custom styled tooltip if needed, but title is what was asked for initially. 
               However, with Tailwind we can make a custom one easily. Let's stick to the title attribute for simplicity 
               unless user wants more, but I'll add a 'formula' hint on hover maybe? 
               The previous CSS had a custom tooltip. Let's replicate that with Tailwind group classes.
           */}
           <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-popover text-popover-foreground text-xs rounded shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-10 pointer-events-none">
             Formula: ({intlPrice || 'Price'} / 31.1035) * {exchangeRate}
           </div>

          <div className="text-sm font-medium text-primary uppercase tracking-wider mb-2">
            Domestic Price (AU9999)
          </div>
          <div className="text-4xl font-bold text-primary flex items-baseline justify-center">
            {domesticPrice}
            <span className="text-lg text-muted-foreground ml-1 font-normal">CNY/g</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
