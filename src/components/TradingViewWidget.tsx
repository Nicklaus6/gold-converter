'use client';

import { useEffect, useRef, memo } from 'react';

import { Card } from "@/components/ui/card"

function TradingViewWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (container.current && !container.current.querySelector('script')) {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = `
        {
          "autosize": true,
          "symbol": "OANDA:XAUUSD",
          "interval": "D",
          "timezone": "Etc/UTC",
          "theme": "dark",
          "style": "1",
          "locale": "en",
          "enable_publishing": false,
          "backgroundColor": "rgba(15, 23, 42, 1)",
          "gridColor": "rgba(51, 65, 85, 0.5)",
          "hide_top_toolbar": false,
          "hide_legend": false,
          "save_image": false,
          "calendar": false,
          "hide_volume": true,
          "support_host": "https://www.tradingview.com"
        }`;
      container.current.appendChild(script);
    }
  }, []);

  return (
    <Card className="h-[600px] w-full overflow-hidden bg-card border-border shadow-md">
      <div className="tradingview-widget-container h-full w-full" ref={container}>
        <div className="tradingview-widget-container__widget h-[calc(100%-32px)] w-full"></div>
        {/* TradingView Copyright could go here if needed per their terms, usually widget handles it */}
      </div>
    </Card>
  );
}

export default memo(TradingViewWidget);
