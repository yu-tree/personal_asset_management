import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@radix-ui/react-tabs';
import { 
  Wallet, TrendingUp, DollarSign, AlertCircle, 
  Settings, UserPlus, BarChart3 
} from 'lucide-react';

// --- 컴포넌트 임포트 ---
import { DashboardCard } from './components/DashboardCard';
import { StreamGraph } from './components/StreamGraph';
import { ComparisonChart } from './components/ComparisonChart';
import { ProgressReport } from './components/ProgressReport';
import { PortfolioTable } from './components/PortfolioTable';
import { DividendTable } from './components/DividendTable';
import { RebalancingSimulator } from './components/RebalancingSimulator';
import { SpendingWeather } from './components/SpendingWeather';
import { SpendingSimulator } from './components/SpendingSimulator';
import { BudgetChart } from './components/BudgetChart';
import AssetCityMap from './components/AssetCityMap';

export default function App() {
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [isWannabeModalOpen, setIsWannabeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">개인 자산관리</h1>
            <p className="text-gray-500">내 돈의 흐름을 한눈에 파악하고 시뮬레이션하세요</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-sm text-gray-400">Last updated: 2025.12.16</p>
          </div>
        </header>

        <Tabs defaultValue="dashboard" className="w-full space-y-8">
          <TabsList className="flex gap-2 bg-white p-1.5 rounded-xl shadow-sm border border-gray-100 w-fit mb-8">
            <TabsTrigger value="dashboard" className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all cursor-pointer outline-none">
              <Wallet className="w-4 h-4" /> 통합 대시보드
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all cursor-pointer outline-none">
              <TrendingUp className="w-4 h-4" /> 투자 포트폴리오
            </TabsTrigger>
            <TabsTrigger value="cashflow" className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all cursor-pointer outline-none">
              <DollarSign className="w-4 h-4" /> 자금 흐름 & 소비
            </TabsTrigger>
          </TabsList>

          {/* 1. 통합 대시보드 */}
          <TabsContent value="dashboard" className="space-y-6 animate-in fade-in duration-500">
            {/* 상단: KPI 카드 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <DashboardCard title="총 자산" value="₩52,400,000" change={8.5} period="전월 대비" />
              <DashboardCard title="투자 수익률" value="+15.2%" change={3.2} period="전년 대비" />
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-gray-500 font-medium text-sm">이번달 지출 현황</span>
                    <span className="text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-bold">Good</span>
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-2xl font-bold text-gray-900">120만</span>
                    <span className="text-sm text-gray-400">/ 예산 200만</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mt-4">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
            </div>

            {/* 중단: 그래프 */}
            <StreamGraph />

            {/* 하단: ME vs Wannabe & 자산 계획 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* ME vs Wannabe */}
              <div className="relative group bg-white rounded-xl shadow-sm border border-gray-200 p-1">
                 {/* 설정 버튼 (아이콘 겹침 해결: 여기서만 렌더링) */}
                <button onClick={() => setIsWannabeModalOpen(true)} className="absolute top-5 right-5 z-10 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                  <UserPlus className="w-5 h-5" />
                </button>
                <ComparisonChart />
              </div>

              {/* 자산 변화 계획 */}
              <div className="relative">
                {/* 설정 버튼 */}
                <button onClick={() => setIsPlanModalOpen(true)} className="absolute top-6 right-6 z-20 p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
                <ProgressReport />
              </div>
            </div>

            {/* New: 자산 도시 맵 */}
            <AssetCityMap />
          </TabsContent>

          {/* 2. 투자 포트폴리오 */}
          <TabsContent value="portfolio" className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 좌측: 보유 종목 및 배당 (스크롤 적용) */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-4 border-b border-gray-100 bg-gray-50 font-bold text-gray-700">보유 종목 현황</div>
                  {/* 스크롤 영역 설정 */}
                  <div className="max-h-[400px] overflow-y-auto p-4 custom-scrollbar">
                    <PortfolioTable />
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                   <div className="p-4 border-b border-gray-100 bg-gray-50 font-bold text-gray-700">배당 및 실현 손익</div>
                   {/* 스크롤 영역 설정 */}
                   <div className="max-h-[300px] overflow-y-auto p-4 custom-scrollbar">
                    <DividendTable />
                   </div>
                </div>
              </div>

              {/* 우측: 유틸리티 */}
              <div className="flex flex-col gap-6">
                <RebalancingSimulator />
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 h-[400px] flex flex-col">
                   <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-gray-800 flex items-center gap-2"><BarChart3 className="w-4 h-4" /> 관심 종목 Tracking</h3>
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">Live</span>
                   </div>
                   <div className="flex-1 bg-gray-50 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm">
                      TradingView Widget Area (Embed)
                   </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* 3. 자금 흐름 & 소비 (레이아웃 수정) */}
          <TabsContent value="cashflow" className="space-y-6 animate-in fade-in duration-500">
            {/* 상단 섹션: 높이 자동 조절로 변경하여 겹침 방지 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"> 
              
              {/* 좌측: 지출 방어선 (2/3) */}
              <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-4 min-h-[400px]">
                <BudgetChart />
              </div>

              {/* 우측: 날씨 + 알림 (1/3) */}
              <div className="flex flex-col gap-6">
                {/* 1) 소비 날씨 */}
                <SpendingWeather />

                {/* 2) 알림 영역 */}
                <div className="flex-1 bg-white p-5 rounded-xl shadow-sm border border-red-100 bg-gradient-to-br from-white to-red-50/30">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2 text-sm">
                      <AlertCircle className="w-4 h-4 text-red-500" /> 고정 지출 알림
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-white border border-red-200 rounded-lg shadow-sm">
                      <div><span className="text-xs font-bold text-gray-700 block">자동차 보험료</span><span className="text-[10px] text-gray-400">12.21 예정</span></div>
                      <span className="text-sm font-bold text-red-600">-150,000</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/60 border border-gray-200 rounded-lg">
                      <div><span className="text-xs font-medium text-gray-600 block">넷플릭스</span><span className="text-[10px] text-gray-400">12.25 예정</span></div>
                      <span className="text-sm text-gray-500">-17,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 하단: 구매 시뮬레이터 */}
            <div className="w-full">
              <SpendingSimulator />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}