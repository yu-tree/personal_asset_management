import React from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react'; // Settings 아이콘 삭제

export const ProgressReport = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 relative h-full">
      {/* 1. 내부 설정 버튼 삭제 (App.tsx에서 제어) */}
      
      <h3 className="text-lg font-bold text-gray-800 mb-6">자산 구성 변화 계획</h3>

      {/* 범례 추가 (가독성 해결) */}
      <div className="flex justify-end gap-3 mb-4 text-xs text-gray-500">
        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-gray-900 rounded-full"></div>현재</div>
        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500/30 rounded-full"></div>목표</div>
      </div>

      {/* 2. 막대 그래프 */}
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
          {/* 그래프 영역 */}
          <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden">
             {/* 목표값 (연한 배경) - z-index로 순서 조정 */}
            <div className="absolute top-0 left-0 h-full bg-green-500/30 z-0" style={{ width: '70%' }}></div>
             {/* 현재값 (진한 막대) */}
            <div className="absolute top-0 left-0 h-full bg-gray-900 z-10 rounded-r-full" style={{ width: '60%' }}></div>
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
          <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden">
            {/* 현재값이 목표보다 클 때 (줄여야 하는 상황) */}
            <div className="absolute top-0 left-0 h-full bg-gray-900 z-10 rounded-r-full" style={{ width: '80%' }}></div>
            <div className="absolute top-0 left-0 h-full bg-blue-500/30 z-20 border-r-2 border-blue-500" style={{ width: '60%' }}></div>
          </div>
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>목표 60%</span>
            <span>현재 80% (초과)</span>
          </div>
        </div>
      </div>

      {/* 하단 리포트 */}
      <div className="bg-green-50 p-4 rounded-lg border border-green-100">
        <h4 className="flex items-center gap-2 font-bold text-green-800 text-sm mb-2">
          <Lightbulb className="w-4 h-4" /> 추천 액션 플랜
        </h4>
        <ul className="text-xs text-green-700 space-y-1 list-disc list-inside">
          <li>예금 비중 축소 필요 (안전자산 과다)</li>
          <li>월 ₩1M씩 적립식 주식 매수 추천</li>
        </ul>
      </div>
    </div>
  );
};