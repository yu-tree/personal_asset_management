import React, { useState } from 'react';
import { SlidersHorizontal, PieChart, ArrowRight, CheckCircle2, X } from 'lucide-react';

export const RebalancingSimulator = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'ALL' | 'SECTOR' | 'INDIVIDUAL'>('INDIVIDUAL');

  // 메인 화면 (카드 형태)
  if (!isOpen) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-blue-600" />
          리밸런싱 시뮬레이터
        </h3>
        <p className="text-sm text-gray-500 mb-6">
          현재 포트폴리오 비중을 조정하고 필요한 매수/매도 수량을 계산해보세요.
        </p>
        
        <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-100">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">현재 안전자산 비중</span>
            <span className="font-bold text-blue-700">32%</span>
          </div>
          <div className="w-full bg-blue-200 h-2 rounded-full overflow-hidden">
             <div className="bg-blue-600 h-full w-[32%]"></div>
          </div>
        </div>

        <button 
          onClick={() => setIsOpen(true)}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          시뮬레이션 시작하기 <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // 모달 화면 (시뮬레이션 진행)
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* 모달 헤더 */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-lg text-gray-900">리밸런싱 설정</h3>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-gray-200 rounded-full">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 모달 내용 */}
        <div className="p-6">
          {/* 탭 선택 */}
          <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-lg w-fit mx-auto">
            <button 
              onClick={() => setMode('ALL')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${mode === 'ALL' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
            >
              ① 전체 자산
            </button>
            <button 
              onClick={() => setMode('SECTOR')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${mode === 'SECTOR' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
            >
              ② 섹터별
            </button>
            <button 
              onClick={() => setMode('INDIVIDUAL')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${mode === 'INDIVIDUAL' ? 'bg-white shadow text-blue-600' : 'text-gray-500'}`}
            >
              ③ 개별 종목
            </button>
          </div>

          {/* 시뮬레이션 UI (간단 예시) */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-700">삼성전자</span>
              <span className="text-sm text-gray-500">현재 35% → 목표 <span className="text-blue-600 font-bold">35%</span></span>
            </div>
            <input type="range" className="w-full accent-blue-600" min="0" max="100" defaultValue="35" />

            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-700">NAVER</span>
              <span className="text-sm text-gray-500">현재 46% → 목표 <span className="text-blue-600 font-bold">40%</span></span>
            </div>
            <input type="range" className="w-full accent-blue-600" min="0" max="100" defaultValue="40" />
          </div>

          {/* 결과 미리보기 */}
          <div className="mt-8 p-4 bg-green-50 border border-green-100 rounded-lg flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-bold text-green-800 text-sm">Action Plan</p>
              <ul className="text-xs text-green-700 mt-1 list-disc list-inside">
                <li>NAVER 5주 매도 (약 95만원)</li>
                <li>현금 확보 후 비중 조정 완료</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 모달 하단 버튼 */}
        <div className="p-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50">
          <button onClick={() => setIsOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg text-sm font-medium">취소</button>
          <button onClick={() => setIsOpen(false)} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold shadow-md">
            적용하기
          </button>
        </div>
      </div>
    </div>
  );
};