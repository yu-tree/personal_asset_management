import React from 'react';

// 자산 타입 정의
type AssetType = 'STOCK' | 'REAL_ESTATE' | 'CASH' | 'CRYPTO';

// [중요] 여기에 사용할 3D 이미지 경로를 넣어주세요. (public 폴더 혹은 import 사용)
// 현재는 예시로 무료 이미지 placeholder를 사용합니다.
const IMG_BUILDING_LARGE = "https://cdn-icons-png.flaticon.com/512/2666/2666506.png"; // 큰 빌딩
const IMG_BUILDING_SMALL = "https://cdn-icons-png.flaticon.com/512/4624/4624977.png"; // 작은 빌딩
const IMG_HOUSE = "https://cdn-icons-png.flaticon.com/512/619/619153.png";          // 주택
const IMG_COIN = "https://cdn-icons-png.flaticon.com/512/9322/9322197.png";           // 코인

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

const getBuildingImage = (type: AssetType, value: number) => {
  // 1. 코인이면 코인 이미지
  if (type === 'CRYPTO') return IMG_COIN;
  // 2. 금액이 1000만원 이상이면 큰 빌딩
  if (value >= 10000000) return IMG_BUILDING_LARGE;
  // 3. 금액이 500만원 이상이면 작은 빌딩
  if (value >= 5000000) return IMG_BUILDING_SMALL;
  // 4. 그 외는 작은 집
  return IMG_HOUSE;
};

const AssetCityMap = () => {
  const allAssets = MOCK_ACCOUNTS.flatMap(acc => acc.assets);
  const maxVal = Math.max(...allAssets.map(a => a.value), 1); 

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        🏙️ My Asset City <span className="text-sm font-normal text-gray-500">(자산 구조 맵)</span>
      </h2>
      
      {/* 4열 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_ACCOUNTS.map((account) => (
          <div 
            key={account.id} 
            className="relative bg-[#e6f2ff] rounded-xl border-b-[8px] border-[#bfdbfe] p-4 min-h-[260px] flex flex-col justify-end transition-all hover:translate-y-1"
          >
            {/* 상단: 계좌 이름표 */}
            <div className="absolute top-0 left-0 w-full p-3 flex justify-between items-start bg-white/60 rounded-t-xl backdrop-blur-sm">
              <span className="font-bold text-gray-700 text-sm">{account.name}</span>
              <span className="text-[10px] text-gray-500 border px-1.5 py-0.5 rounded bg-white">{account.provider}</span>
            </div>

            {/* 중단: 건물들이 들어서는 땅바닥 */}
            <div className="flex items-end justify-around gap-2 w-full pb-2 z-10">
              {account.assets.map((asset) => {
                // 높이 계산 (시각적 효과)
                const heightPercent = Math.min(Math.max((asset.value / maxVal) * 100, 30), 80);
                const imgSrc = getBuildingImage(asset.type, asset.value);
                
                return (
                  <div key={asset.id} className="relative group flex flex-col items-center w-full transition-transform hover:scale-110 cursor-pointer">
                    {/* 호버 시 금액 툴팁 */}
                    <div className="absolute -top-10 opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-[10px] px-2 py-1 rounded transition-opacity z-20 whitespace-nowrap shadow-lg">
                      {asset.name}: ₩{(asset.value / 10000).toLocaleString()}만
                    </div>

                    {/* 3D 이미지 렌더링 */}
                    <img 
                      src={imgSrc} 
                      alt={asset.name}
                      className="object-contain drop-shadow-md"
                      style={{ height: `${heightPercent}px`, maxHeight: '120px' }} 
                    />
                    
                    {/* 하단: 자산 이름 */}
                    <span className="text-[10px] text-gray-600 mt-1 font-bold truncate w-full text-center bg-white/50 rounded px-1">
                      {asset.name}
                    </span>
                  </div>
                );
              })}
              
              {account.assets.length === 0 && (
                <div className="text-gray-400 text-xs text-center w-full pb-6">자산 없음</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetCityMap;