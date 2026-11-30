import React from 'react'; // 이 줄을 꼭 추가해주세요.
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { month: '1월', 주식: 4000, 부동산: 2400, 예금: 2400, 암호화폐: 1000 },
  { month: '2월', 주식: 4200, 부동산: 2398, 예금: 2800, 암호화폐: 1200 },
  { month: '3월', 주식: 4500, 부동산: 3800, 예금: 2000, 암호화폐: 1500 },
  { month: '4월', 주식: 5000, 부동산: 3908, 예금: 2780, 암호화폐: 1800 },
  { month: '5월', 주식: 5300, 부동산: 4800, 예금: 1890, 암호화폐: 2000 },
  { month: '6월', 주식: 5800, 부동산: 3800, 예금: 2390, 암호화폐: 2200 },
  { month: '7월', 주식: 6100, 부동산: 4300, 예금: 3490, 암호화폐: 2500 },
  { month: '8월', 주식: 6500, 부동산: 4300, 예금: 3490, 암호화폐: 2700 },
];

export function StreamGraph() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl mb-4">자산 변화 추이</h3>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip 
            formatter={(value: number) => `₩${value.toLocaleString()}`}
            contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)' }}
          />
          <Legend />
          <Area type="monotone" dataKey="주식" stackId="1" stroke="#3b82f6" fill="#3b82f6" />
          <Area type="monotone" dataKey="부동산" stackId="1" stroke="#10b981" fill="#10b981" />
          <Area type="monotone" dataKey="예금" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
          <Area type="monotone" dataKey="암호화폐" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
