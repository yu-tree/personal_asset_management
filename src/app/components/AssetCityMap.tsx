import React from 'react';

type AssetType = 'STOCK' | 'REAL_ESTATE' | 'CASH' | 'CRYPTO';

interface Asset {
  id: string; name: string; type: AssetType; value: number;
}
interface Account {
  id: string; name: string; provider: string; assets: Asset[];
}

const MOCK_ACCOUNTS: Account[] = [
  {
    id: 'acc-1', name: '주식 계좌', provider: '키움증권',
    assets: [
      { id: 'a1', name: '삼성전자', type: 'STOCK', value: 8500000 },
      { id: 'a2', name: '현대차', type: 'STOCK', value: 4200000 },
      { id: 'a3', name: '예수금', type: 'CASH', value: 1500000 },
    ],
  },
  {
    id: 'acc-2', name: '비상금 통장', provider: '토스뱅크',
    assets: [
      { id: 'a4', name: '파킹통장', type: 'CASH', value: 5000000 },
    ],
  },
  {
    id: 'acc-3', name: '코인 지갑', provider: '업비트',
    assets: [
      { id: 'a5', name: '비트코인', type: 'CRYPTO', value: 12000000 },
      { id: 'a6', name: '이더리움', type: 'CRYPTO', value: 3500000 },
    ],
  },
  {
    id: 'acc-4', name: '부동산/기타', provider: '임대차',
    assets: [
      { id: 'a7', name: '오피스텔 보증금', type: 'REAL_ESTATE', value: 50000000 },
    ],
  },
];

const getBuildingColor = (type: AssetType) => {
  // Tailwind 색상 클래스 직접 사용 (테두리 포함)
  switch (type) {
    case 'STOCK': return 'bg-blue-500 border-blue-600';     // 파랑
    case 'REAL_ESTATE': return 'bg-orange-500 border-orange-600'; // 주황
    case 'CRYPTO': return 'bg-purple-500 border-purple-600'; // 보라
    case 'CASH': return 'bg-green-500 border-green-600';    // 초록
    default: return 'bg-gray-400 border-gray-500';
  }
};

const AssetCityMap = () => {
  const allAssets = MOCK_ACCOUNTS.flatMap(acc => acc.assets);
  const maxVal = Math.max(...allAssets.map(a => a.value), 1); 

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        🏙️ My Asset City <span className="text-sm font-normal text-gray-500">(자산 구조 맵)</span>
      </h2>
      
      {/* 반응형 그리드: 모바일 1열, 태블릿 2열, PC 4열 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_ACCOUNTS.map((account) => (
          <div 
            key={account.id} 
            className="relative bg-gray-50 rounded-xl border-b-[6px] border-gray-300 p-4 min-h-[240px] flex flex-col justify-end transition-colors hover:border-blue-300"
          >
            {/* 상단: 계좌 이름표 */}
            <div className="absolute top-0 left-0 w-full p-3 border-b border-gray-100 flex justify-between items-start bg-white/50 rounded-t-xl">
              <span className="font-bold text-gray-700 text-sm">{account.name}</span>
              <span className="text-[10px] text-gray-500 border px-1.5 py-0.5 rounded bg-white">{account.provider}</span>
            </div>

            {/* 중단: 건물들이 들어서는 땅바닥 (items-end로 아래 정렬) */}
            <div className="flex items-end justify-around gap-2 w-full h-[160px] pb-1 mt-6 border-b border-gray-200/50">
              {account.assets.map((asset) => {
                // 높이 계산 (최소 10% 보장)
                const heightPercent = Math.max((asset.value / maxVal) * 100, 10);
                
                return (
                  <div key={asset.id} className="relative group flex flex-col items-center w-full">
                    {/* 호버 시 금액 툴팁 */}
                    <div className="absolute -top-8 opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-[10px] px-2 py-1 rounded transition-opacity z-10 whitespace-nowrap pointer-events-none shadow-lg">
                      ₩{(asset.value / 10000).toLocaleString()}만
                    </div>

                    {/* 건물 본체 (스타일 단순화) */}
                    <div 
                      className={`w-full max-w-[40px] rounded-t shadow-sm border-x border-t transition-transform hover:scale-y-105 origin-bottom ${getBuildingColor(asset.type)}`}
                      style={{ height: `${heightPercent}%`, minHeight: '4px' }}
                    >
                      {/* 창문 효과 제거 -> 깔끔한 단색으로 변경 */}
                    </div>
                    
                    {/* 하단: 자산 이름 */}
                    <span className="text-[10px] text-gray-500 mt-2 font-medium truncate w-full text-center">
                      {asset.name}
                    </span>
                  </div>
                );
              })}
              
              {account.assets.length === 0 && (
                <div className="text-gray-300 text-xs text-center w-full pb-6">건물 없음</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetCityMap;