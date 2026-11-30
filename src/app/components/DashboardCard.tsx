import React from 'react'; // 이 줄이 없어서 에러가 발생 중입니다.
import { ArrowRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';
// ... 나머지 코드
import { TrendingUp, TrendingDown } from "lucide-react";

interface DashboardCardProps {
  title: string;
  value: string;
  change: number;
  period: string;
}

export function DashboardCard({ title, value, change, period }: DashboardCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-gray-600 mb-2">{title}</h3>
      <div className="flex items-end justify-between">
        <p className="text-4xl text-gray-900">{value}</p>
        <div className={`flex items-center gap-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
          <span className="text-xl">{Math.abs(change)}%</span>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-2">{period}</p>
    </div>
  );
}
