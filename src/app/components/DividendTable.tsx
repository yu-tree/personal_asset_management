import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface Transaction {
  date: string;
  type: 'dividend' | 'realized';
  stockName: string;
  amount: number;
  shares?: number;
  note: string;
}

const transactions: Transaction[] = [
  {
    date: '2024-12-10',
    type: 'dividend',
    stockName: '삼성전자',
    amount: 18000,
    note: '분기 배당',
  },
  {
    date: '2024-12-05',
    type: 'realized',
    stockName: '카카오',
    amount: 125000,
    shares: 5,
    note: '일부 매도',
  },
  {
    date: '2024-11-28',
    type: 'realized',
    stockName: 'NAVER',
    amount: -45000,
    shares: 3,
    note: '손절',
  },
  {
    date: '2024-11-20',
    type: 'dividend',
    stockName: 'NAVER',
    amount: 12500,
    note: '분기 배당',
  },
  {
    date: '2024-11-15',
    type: 'realized',
    stockName: 'SK하이닉스',
    amount: 280000,
    shares: 2,
    note: '차익 실현',
  },
  {
    date: '2024-10-25',
    type: 'dividend',
    stockName: '카카오',
    amount: 8400,
    note: '분기 배당',
  },
  {
    date: '2024-10-18',
    type: 'realized',
    stockName: '삼성전자',
    amount: 95000,
    shares: 10,
    note: '일부 익절',
  },
  {
    date: '2024-10-10',
    type: 'dividend',
    stockName: 'SK하이닉스',
    amount: 15000,
    note: '분기 배당',
  },
];

export function DividendTable() {
  const totalDividend = transactions
    .filter((t) => t.type === 'dividend')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalRealized = transactions
    .filter((t) => t.type === 'realized')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mt-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl">배당 및 실현 손익</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
            <DollarSign className="w-4 h-4 text-blue-600" />
            <div>
              <p className="text-xs text-gray-600">총 배당</p>
              <p className="text-sm text-blue-600">₩{totalDividend.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <div>
              <p className="text-xs text-gray-600">실현 손익</p>
              <p
                className={`text-sm ${
                  totalRealized >= 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {totalRealized >= 0 ? '+' : ''}₩{totalRealized.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 px-4">날짜</th>
              <th className="text-left py-3 px-4">구분</th>
              <th className="text-left py-3 px-4">종목명</th>
              <th className="text-right py-3 px-4">수량</th>
              <th className="text-right py-3 px-4">금액</th>
              <th className="text-left py-3 px-4">비고</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, index) => (
              <tr key={index} className="border-b hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4 text-sm text-gray-600">
                  {transaction.date}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                      transaction.type === 'dividend'
                        ? 'bg-blue-100 text-blue-700'
                        : transaction.amount >= 0
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {transaction.type === 'dividend' ? (
                      <>
                        <DollarSign className="w-3 h-3" />
                        배당
                      </>
                    ) : transaction.amount >= 0 ? (
                      <>
                        <TrendingUp className="w-3 h-3" />
                        익절
                      </>
                    ) : (
                      <>
                        <TrendingDown className="w-3 h-3" />
                        손절
                      </>
                    )}
                  </span>
                </td>
                <td className="py-3 px-4">{transaction.stockName}</td>
                <td className="text-right py-3 px-4 text-gray-600">
                  {transaction.shares ? `${transaction.shares}주` : '-'}
                </td>
                <td
                  className={`text-right py-3 px-4 ${
                    transaction.type === 'dividend'
                      ? 'text-blue-600'
                      : transaction.amount >= 0
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {transaction.amount >= 0 ? '+' : ''}₩
                  {transaction.amount.toLocaleString()}
                </td>
                <td className="py-3 px-4 text-sm text-gray-500">
                  {transaction.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">총 수익 (배당 + 실현손익)</span>
          <span
            className={`text-lg ${
              totalDividend + totalRealized >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {totalDividend + totalRealized >= 0 ? '+' : ''}₩
            {(totalDividend + totalRealized).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
