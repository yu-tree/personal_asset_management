import React, { useState } from "react";

// 1. 타입 정의
type AssetType = "STOCK" | "REAL_ESTATE" | "CASH" | "CRYPTO";

interface Asset {
  id: string;
  name: string;
  type: AssetType;
  value: number; // 자산 가치 (건물 높이 결정)
}

interface Account {
  id: string;
  name: string; // 계좌 이름 (땅 이름)
  assets: Asset[];
}

// 2. 가상 데이터 (테스트용)
const MOCK_ACCOUNTS: Account[] = [
  {
    id: "acc-1",
    name: "키움증권 (국내)",
    assets: [
      {
        id: "a1",
        name: "삼성전자",
        type: "STOCK",
        value: 8500000,
      },
      {
        id: "a2",
        name: "현대차",
        type: "STOCK",
        value: 4200000,
      },
      {
        id: "a3",
        name: "예수금",
        type: "CASH",
        value: 1500000,
      },
    ],
  },
  {
    id: "acc-2",
    name: "토스뱅크 (비상금)",
    assets: [
      {
        id: "a4",
        name: "파킹통장",
        type: "CASH",
        value: 5000000,
      },
    ],
  },
  {
    id: "acc-3",
    name: "업비트 (코인)",
    assets: [
      {
        id: "a5",
        name: "비트코인",
        type: "CRYPTO",
        value: 12000000,
      },
      {
        id: "a6",
        name: "이더리움",
        type: "CRYPTO",
        value: 3500000,
      },
    ],
  },
  {
    id: "acc-4",
    name: "부동산/기타",
    assets: [
      {
        id: "a7",
        name: "오피스텔 보증금",
        type: "REAL_ESTATE",
        value: 50000000,
      },
    ],
  },
];

// 3. 헬퍼 함수: 자산 타입별 건물 색상 및 스타일 반환
const getBuildingStyle = (type: AssetType) => {
  switch (type) {
    case "STOCK":
      return "bg-blue-500 border-blue-700"; // 파란 빌딩
    case "REAL_ESTATE":
      return "bg-orange-500 border-orange-700"; // 주황 빌딩 (큰 건물 느낌)
    case "CRYPTO":
      return "bg-purple-500 border-purple-700"; // 보라 빌딩
    case "CASH":
      return "bg-green-500 border-green-700"; // 초록 빌딩
    default:
      return "bg-gray-400 border-gray-600";
  }
};

// 4. 메인 컴포넌트
const AssetCityMap = () => {
  // 전체 자산 중 가장 큰 값을 기준으로 높이 비율을 계산하기 위해 Max값 추출
  const allAssets = MOCK_ACCOUNTS.flatMap((acc) => acc.assets);
  const maxAssetValue = Math.max(
    ...allAssets.map((a) => a.value),
  );

  return (
    <div className="w-full p-6 bg-gray-50 rounded-xl">
      <h2 className="text-xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        🏙️ My Asset City{" "}
        <span className="text-sm font-normal text-gray-500">
          (자산 구조 맵)
        </span>
      </h2>

      {/* 부루마블 보드판 같은 그리드 레이아웃 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {MOCK_ACCOUNTS.map((account) => (
          <div
            key={account.id}
            className="relative bg-white border-2 border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow min-h-[240px] flex flex-col justify-end"
          >
            {/* 계좌 이름 (땅 이름) */}
            <div className="absolute top-0 left-0 bg-gray-100 px-3 py-1 rounded-br-lg border-b border-r border-gray-200">
              <span className="font-semibold text-gray-700 text-sm">
                {account.name}
              </span>
            </div>

            {/* 건물들이 들어서는 영역 (바닥) */}
            <div className="flex items-end justify-around space-x-2 h-[180px] border-b-4 border-gray-300 pb-1 mt-8">
              {account.assets.map((asset) => {
                // 높이 계산 (최대값 대비 비율, 최소 높이 10% 보장)
                const heightPercent = Math.max(
                  (asset.value / maxAssetValue) * 100,
                  15,
                );

                return (
                  <div
                    key={asset.id}
                    className="group relative flex flex-col items-center w-full max-w-[60px]"
                  >
                    {/* 툴팁 (마우스 올리면 금액 표시) */}
                    <div className="opacity-0 group-hover:opacity-100 absolute -top-10 bg-black text-white text-xs px-2 py-1 rounded transition-opacity whitespace-nowrap z-10">
                      {asset.name}:{" "}
                      {(asset.value / 10000).toLocaleString()}
                      만원
                    </div>

                    {/* 건물 본체 */}
                    <div
                      className={`w-full rounded-t-sm shadow-lg transition-all duration-500 ease-out hover:brightness-110 ${getBuildingStyle(asset.type)}`}
                      style={{ height: `${heightPercent}%` }}
                    >
                      {/* 창문 효과 (건물 느낌을 내기 위한 데코레이션) */}
                      <div className="w-full h-full opacity-20 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzhhYWGMYAEYB8RmROaABADeOQ8CXl/xfgAAAABJRU5ErkJggg==')]"></div>
                    </div>

                    {/* 자산 이름 라벨 */}
                    <div className="mt-2 text-xs text-gray-500 font-medium truncate w-full text-center">
                      {asset.name}
                    </div>
                  </div>
                );
              })}

              {/* 자산이 없는 경우 빈 땅 표시 */}
              {account.assets.length === 0 && (
                <div className="text-gray-300 text-sm py-10">
                  건물 없음 (빈 땅)
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetCityMap;