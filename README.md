# Gold Price Converter

A web application to convert International Gold Prices (USD/oz) to Domestic Gold Prices (CNY/g), featuring real-time exchange rates and interactive charts.

## Bash commands
- `pnpm run build`: Build the project
- `pnpm run typecheck`: Run the typechecker
- `pnpm dev`: Run the development server
- `pnpm lint`: Run the linter

## Code style
- Use ES modules (import/export) syntax, not CommonJS (require)
- Destructure imports when possible (eg. import { foo } from 'bar')
- Use **Tailwind CSS** for styling
- Use **shadcn/ui** for components

## Workflow
- Be sure to typecheck when you’re done making a series of code changes
- Prefer running single tests, and not the whole test suite, for performance

## Features
- **Real-time Conversion**: Convert USD/oz to AU9999 CNY/g.
- **Dynamic Exchange Rate**: Fetches live USD/CNY rates.
- **Chart**: Integrated TradingView XAUUSD chart.
- **Persistence**: Remembers user input via LocalStorage.

---
Built with [Next.js](https://nextjs.org).
