import React from 'react';
import { Settings, ArrowRight, Lightbulb } from 'lucide-react';

export const ProgressReport = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative h-full">
      {/* 1. 설정 버튼 복구 */}
      <button className="absolute top-6 right-6 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
        <Settings className="w-5 h-5" />
      </button>

      <h3 className="text-lg font-bold text-gray-800 mb-6">자산 구성 변화 계획</h3>

      {/* 2. 막대 그래프 및 값 표시 */}
      <div className="space-y-6 mb-8">
        {/* 주식 */}
        <div>
          <div className="flex justify-between text-sm mb-2 font-medium">
            <span className="text-gray-700">주식</span>
            <div className="flex gap-4">
              <span className="text-gray-500">₩31.4M</span>
              <ArrowRight className="w-4 h-4 text-gray-300" />
              <span className="text-green-600 font-bold">₩36.7M</span>
            </div>
          </div>
          <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
            {/* 현재값 (검은 막대) */}
            <div className="absolute top-0 left-0 h-full bg-gray-900 rounded-full" style={{ width: '60%' }}></div>
            {/* 목표값 (연한 초록 막대) */}
            <div className="absolute top-0 left-0 h-full bg-green-500/30 rounded-full" style={{ width: '70%' }}></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>현재 60%</span>
            <span>목표 70%</span>
          </div>
        </div>

        {/* 예금 */}
        <div>
          <div className="flex justify-between text-sm mb-2 font-medium">
            <span className="text-gray-700">예금 (안전자산)</span>
            <div className="flex gap-4">
              <span className="text-gray-500">₩42M</span>
              <ArrowRight className="w-4 h-4 text-gray-300" />
              <span className="text-blue-600 font-bold">₩31.4M</span>
            </div>
          </div>
          <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
             {/* 현재값이 목표보다 클 때 (줄여야 함) */}
            <div className="absolute top-0 left-0 h-full bg-blue-500/30 rounded-full" style={{ width: '80%' }}></div>
            <div className="absolute top-0 left-0 h-full bg-gray-900 rounded-full" style={{ width: '60%' }}></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>목표 60%</span>
            <span>현재 80%</span>
          </div>
        </div>
      </div>

      {/* 하단 리포트 */}
      <div className="bg-green-50 p-4 rounded-lg border border-green-100">
        <h4 className="flex items-center gap-2 font-bold text-green-800 text-sm mb-2">
          <Lightbulb className="w-4 h-4" /> 추천 액션 플랜
        </h4>
        <ul className="text-xs text-green-700 space-y-1 list-disc list-inside">
          <li>예금 비중 줄이기: 월 ₩1M씩 주식/채권으로 이동</li>
          <li>채권 투자 시작: 안정적 수익을 위해 국채 매입</li>
        </ul>
      </div>
    </div>
  );
};