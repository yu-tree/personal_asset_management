import { useState } from 'react';
import { Calendar, DollarSign, ShoppingBag, Store, CreditCard } from 'lucide-react';

interface PurchaseItem {
  name: string;
  totalAmount: number;
  installments: number;
  monthlyPayment: number;
  store: string;
}

export function SpendingSimulator() {
  const [itemName, setItemName] = useState('');
  const [totalAmount, setTotalAmount] = useState('');
  const [installments, setInstallments] = useState(0);
  const [store, setStore] = useState('');
  const [recommendation, setRecommendation] = useState<{
    month: string;
    reason: string;
    affordability: 'good' | 'moderate' | 'difficult';
  } | null>(null);

  const monthlyBudget = 2000000;
  const currentSpent = 1200000;
  const remaining = monthlyBudget - currentSpent;

  // Mock upcoming expenses calendar (다가오는 지출 일정)
  const upcomingExpenses = [
    { month: '2024-12', amount: 500000, note: '연말 모임' },
    { month: '2025-01', amount: 200000, note: '설날 선물' },
    { month: '2025-02', amount: 150000, note: '일반 지출' },
    { month: '2025-03', amount: 800000, note: '여행 예정' },
  ];

  const calculateRecommendation = () => {
    const amount = parseInt(totalAmount);
    if (isNaN(amount) || !itemName) return;

    const monthlyPayment = installments > 0 ? amount / installments : amount;

    // Find best month based on upcoming expenses
    let bestMonth = upcomingExpenses[0];
    let minLoad = Infinity;

    upcomingExpenses.forEach((expense) => {
      const totalLoad = expense.amount + monthlyPayment;
      if (totalLoad < minLoad) {
        minLoad = totalLoad;
        bestMonth = expense;
      }
    });

    const affordabilityRatio = (bestMonth.amount + monthlyPayment) / monthlyBudget;
    let affordability: 'good' | 'moderate' | 'difficult';
    let reason: string;

    if (affordabilityRatio < 0.6) {
      affordability = 'good';
      reason = `${bestMonth.month}은 여유가 있어요! (총 ${Math.round(affordabilityRatio * 100)}% 사용)`;
    } else if (affordabilityRatio < 0.85) {
      affordability = 'moderate';
      reason = `${bestMonth.month}도 가능하지만 다른 지출을 줄여야 해요 (총 ${Math.round(affordabilityRatio * 100)}% 사용)`;
    } else {
      affordability = 'difficult';
      reason = `${bestMonth.month}은 부담스러워요. ${installments > 0 ? '더 긴 할부를 권장해요' : '할부를 고려해보세요'} (총 ${Math.round(affordabilityRatio * 100)}% 사용)`;
    }

    setRecommendation({
      month: bestMonth.month,
      reason,
      affordability,
    });
  };

  const getAffordabilityColor = (affordability: string) => {
    switch (affordability) {
      case 'good':
        return 'bg-green-50 text-green-600 border-green-300';
      case 'moderate':
        return 'bg-yellow-50 text-yellow-600 border-yellow-300';
      case 'difficult':
        return 'bg-red-50 text-red-600 border-red-300';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl mb-6">💳 구매 계획 시뮬레이터</h3>

      {/* Input Form */}
      <div className="space-y-4 mb-6">
        <div>
          <label className="flex items-center gap-2 text-sm mb-2">
            <ShoppingBag className="w-4 h-4" />
            사고 싶은 항목
          </label>
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="예: 노트북, 가전제품, 여행 패키지"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm mb-2">
            <DollarSign className="w-4 h-4" />
            총 금액
          </label>
          <input
            type="number"
            value={totalAmount}
            onChange={(e) => setTotalAmount(e.target.value)}
            placeholder="금액 입력"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm mb-2">
            <CreditCard className="w-4 h-4" />
            분납 여부 (개월)
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => setInstallments(0)}
              className={`px-4 py-2 rounded-lg border ${
                installments === 0
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              일시불
            </button>
            {[3, 6, 12].map((months) => (
              <button
                key={months}
                onClick={() => setInstallments(months)}
                className={`px-4 py-2 rounded-lg border ${
                  installments === months
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {months}개월
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm mb-2">
            <Store className="w-4 h-4" />
            구매처
          </label>
          <select
            value={store}
            onChange={(e) => setStore(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">선택하세요</option>
            <option value="온라인">온라인 쇼핑몰</option>
            <option value="오프라인">오프라인 매장</option>
            <option value="직구">해외 직구</option>
            <option value="중고">중고 거래</option>
          </select>
        </div>

        <button
          onClick={calculateRecommendation}
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Calendar className="w-4 h-4 inline mr-2" />
          적절한 구매 시기 확인
        </button>
      </div>

      {/* Recommendation Result */}
      {recommendation && (
        <div
          className={`p-6 border-2 rounded-lg ${getAffordabilityColor(
            recommendation.affordability
          )}`}
        >
          <h4 className="text-lg mb-3">📅 추천 구매 시기</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>권장 구매 월:</span>
              <span className="text-xl">{recommendation.month}</span>
            </div>
            {installments > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span>월 납입액:</span>
                <span>
                  ₩{Math.round(parseInt(totalAmount) / installments).toLocaleString()}
                </span>
              </div>
            )}
            <p className="text-sm pt-2 border-t">{recommendation.reason}</p>
          </div>
        </div>
      )}

      {/* Upcoming Expenses Calendar */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm mb-3 text-gray-700">📆 다가오는 지출 일정</h4>
        <div className="space-y-2">
          {upcomingExpenses.map((expense, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="text-gray-600">{expense.month}</span>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">{expense.note}</span>
                <span className="text-gray-900">₩{expense.amount.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}