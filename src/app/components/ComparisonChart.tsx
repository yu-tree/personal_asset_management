import React from 'react';
import { UserPlus } from 'lucide-react';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer
} from 'recharts';

const data = [
  { subject: '주식', A: 120, B: 110, fullMark: 150 },
  { subject: '부동산', A: 98, B: 130, fullMark: 150 },
  { subject: '예금', A: 86, B: 130, fullMark: 150 },
  { subject: '암호화폐', A: 99, B: 100, fullMark: 150 },
  { subject: '채권', A: 85, B: 90, fullMark: 150 },
  { subject: '현금', A: 65, B: 85, fullMark: 150 },
];

export const ComparisonChart = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative h-full flex flex-col">
      {/* 1. 워너비 불러오기 버튼 복구 */}
      <button className="absolute top-6 right-6 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors" title="워너비 포트폴리오 불러오기">
        <UserPlus className="w-5 h-5" />
      </button>

      <h3 className="text-lg font-bold text-gray-800 mb-2">ME vs Wannabe</h3>
      <p className="text-sm text-gray-500 mb-6">나의 포트폴리오와 목표(Wannabe) 비교</p>
      
      <div className="flex-1 min-h-[250px] -ml-6">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
            <Radar name="ME (현재)" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
            <Radar name="Wannabe (목표)" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-center gap-4 mt-2 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-500/40 border border-blue-500 rounded-sm"></div>
          <span className="text-gray-600">현재 (ME)</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-500/40 border border-green-500 rounded-sm"></div>
          <span className="text-gray-600">목표 (Wannabe)</span>
        </div>
      </div>
    </div>
  );
};