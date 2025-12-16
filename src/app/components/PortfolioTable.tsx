interface Stock {
  name: string;
  ticker: string;
  shares: number;
  currentPrice: number;
  totalValue: number;
  percentage: number;
  change: number;
}

const stocks: Stock[] = [
  { name: '삼성전자', ticker: '005930', shares: 50, currentPrice: 72000, totalValue: 3600000, percentage: 35, change: 2.5 },
  { name: '카카오', ticker: '035720', shares: 30, currentPrice: 48000, totalValue: 1440000, percentage: 14, change: -1.2 },
  { name: 'NAVER', ticker: '035420', shares: 25, currentPrice: 190000, totalValue: 4750000, percentage: 46, change: 3.8 },
  { name: 'SK하이닉스', ticker: '000660', shares: 10, currentPrice: 125000, totalValue: 1250000, percentage: 12, change: 1.5 },
];

export function PortfolioTable() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl mb-4">보유 종목</h3>
      <div className="overflow-x-auto overflow-y-auto max-h-80">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4">종목명</th>
              <th className="text-left py-3 px-4">티커</th>
              <th className="text-right py-3 px-4">보유수량</th>
              <th className="text-right py-3 px-4">현재가</th>
              <th className="text-right py-3 px-4">평가액</th>
              <th className="text-right py-3 px-4">비중</th>
              <th className="text-right py-3 px-4">수익률</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock) => (
              <tr key={stock.ticker} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{stock.name}</td>
                <td className="py-3 px-4 text-gray-600">{stock.ticker}</td>
                <td className="text-right py-3 px-4">{stock.shares}</td>
                <td className="text-right py-3 px-4">₩{stock.currentPrice.toLocaleString()}</td>
                <td className="text-right py-3 px-4">₩{stock.totalValue.toLocaleString()}</td>
                <td className="text-right py-3 px-4">{stock.percentage}%</td>
                <td className={`text-right py-3 px-4 ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stock.change >= 0 ? '+' : ''}{stock.change}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
