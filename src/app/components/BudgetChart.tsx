import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

// 지출 방어선 형태: 예산에서 지출이 빠지는 구조
const data = [
  { day: 1, remaining: 2000000, guideline: 2000000 },
  { day: 5, remaining: 1700000, guideline: 1833333 },
  { day: 10, remaining: 1350000, guideline: 1666667 },
  { day: 15, remaining: 800000, guideline: 1000000 },
  { day: 20, remaining: 450000, guideline: 666667 },
  { day: 25, remaining: 150000, guideline: 333333 },
  { day: 30, remaining: -100000, guideline: 0 },
];

export function BudgetChart() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl mb-4">지출 방어선</h3>
      <p className="text-sm text-gray-600 mb-4">
        잔여 예산이 방어선 위에 있으면 안전해요
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorRemaining" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorGuideline" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="day"
            label={{ value: '일', position: 'insideBottomRight', offset: -5 }}
          />
          <YAxis
            tickFormatter={(value) => {
              if (value < 0) return `-₩${Math.abs(value / 10000).toFixed(0)}만`;
              return `₩${(value / 10000).toFixed(0)}만`;
            }}
          />
          <Tooltip
            formatter={(value: number) => {
              if (value < 0) return `-₩${Math.abs(value).toLocaleString()}`;
              return `₩${value.toLocaleString()}`;
            }}
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}
          />
          <Legend />
          
          {/* Guideline - 이상적인 소비 페이스 */}
          <Area
            type="monotone"
            dataKey="guideline"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#colorGuideline)"
            name="방어선 (권장)"
            strokeDasharray="5 5"
          />
          
          {/* Actual Remaining Budget */}
          <Area
            type="monotone"
            dataKey="remaining"
            stroke="#3b82f6"
            strokeWidth={3}
            fill="url(#colorRemaining)"
            name="남은 예산"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <div>
            <span className="block">남은 예산</span>
            <span className="text-xs text-gray-500">현재 잔여 금액</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-green-500"></div>
          <div>
            <span className="block">방어선</span>
            <span className="text-xs text-gray-500">안전한 소비 페이스</span>
          </div>
        </div>
      </div>

      {/* Status Indicator */}
      <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">현재 상태</p>
            <p className="text-lg text-blue-600">방어선 아래</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">권장 조치</p>
            <p className="text-sm text-orange-600">⚠️ 절약 모드 필요</p>
          </div>
        </div>
      </div>
    </div>
  );
}