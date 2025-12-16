import React, { useState } from 'react';
import { X, Save, Plus, Trash2, Edit2 } from 'lucide-react';

interface DataManagerProps {
  onClose: () => void;
}

const TABS = [
  { id: 'accounts', label: 'Accounts (계좌)' },
  { id: 'asset_info', label: 'Asset Info (자산정보)' },
  { id: 'trade_history', label: 'Trade History (매매)' },
  { id: 'daily_prices', label: 'Prices (시세)' },
  { id: 'transactions', label: 'Transactions (입출금)' },
];

export const DataManager = ({ onClose }: DataManagerProps) => {
  const [activeTab, setActiveTab] = useState('accounts');

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white w-[90%] max-w-5xl h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* 헤더 */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-900">ME 데이터 관리자</h2>
            <p className="text-sm text-gray-500">원본 데이터 소스(Excel/DB)를 직접 수정합니다.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* 메인 컨텐츠 */}
        <div className="flex flex-1 overflow-hidden">
          {/* 사이드바 (테이블 목록) */}
          <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 flex flex-col gap-2 overflow-y-auto">
            <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">Tables</div>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id ? 'bg-white text-blue-600 shadow-sm border border-gray-100' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 테이블 뷰어 영역 */}
          <div className="flex-1 p-8 overflow-auto bg-white">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                📂 {TABS.find(t => t.id === activeTab)?.label}.xlsx
              </h3>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded hover:bg-gray-200">
                  <Plus className="w-4 h-4" /> 행 추가
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700">
                  <Save className="w-4 h-4" /> 저장
                </button>
              </div>
            </div>

            {/* 가짜 데이터 테이블 예시 */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3">ID</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Value / Info</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[1, 2, 3, 4, 5].map((row) => (
                    <tr key={row} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-4 font-mono text-gray-400">#{row}</td>
                      <td className="px-6 py-4 text-gray-800 font-medium">Data_Item_{row}</td>
                      <td className="px-6 py-4 text-gray-500">Type_A</td>
                      <td className="px-6 py-4 text-gray-500">Sample Data...</td>
                      <td className="px-6 py-4 text-right flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1 text-blue-500 hover:bg-blue-50 rounded"><Edit2 className="w-4 h-4"/></button>
                        <button className="p-1 text-red-500 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4"/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-center text-xs text-gray-400">
              * 실제로는 연결된 DB나 엑셀 파일의 데이터를 불러와 표시합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};