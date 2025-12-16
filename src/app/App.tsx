import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@radix-ui/react-tabs';
import { 
  Wallet, TrendingUp, DollarSign, AlertCircle, 
  Settings, UserPlus, ArrowRight, BarChart3 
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

// [New] 새로 만든 자산 도시 맵 임포트
import AssetCityMap from './components/ui/AssetCityMap';

export default function App() {
  // 모달 제어를 위한 상태 (실제 구현 시 Dialog 컴포넌트와 연결)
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
          {/* --- 네비게이션 탭 --- */}
          <TabsList className="flex gap-2 bg-white p-1.5 rounded-xl shadow-sm border border-gray-100 w-fit mb-8">
            <TabsTrigger
              value="dashboard"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all cursor-pointer outline-none"
            >
              <Wallet className="w-4 h-4" /> 통합 대시보드
            </TabsTrigger>
            <TabsTrigger
              value="portfolio"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all cursor-pointer outline-none"
            >
              <TrendingUp className="w-4 h-4" /> 투자 포트폴리오
            </TabsTrigger>
            <TabsTrigger
              value="cashflow"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-gray-600 data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=active]:shadow-md transition-all cursor-pointer outline-none"
            >
              <DollarSign className="w-4 h-4" /> 자금 흐름 & 소비
            </TabsTrigger>
          </TabsList>

          {/* =====================================================================================
              1. 통합 대시보드 (Dashboard)
          ===================================================================================== */}
          <TabsContent value="dashboard" className="space-y-6 animate-in fade-in duration-500">
            {/* 상단: 핵심 지표 카드 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <DashboardCard
                title="총 자산 (Net Worth)"
                value="₩52,400,000"
                change={8.5}
                period="전월 대비"
              />
              <DashboardCard
                title="투자 수익률"
                value="+15.2%"
                change={3.2}
                period="전년 대비"
              />
              {/* 지출 카드: 예산 대비 현재 지출 */}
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

            {/* 중단: Stream Graph (메인) */}
            <StreamGraph />

            {/* 하단: ME vs Wannabe & 자산 계획 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* ME vs Wannabe */}
              <div className="relative group">
                {/* [요청] Wannabe 리스트 선택 버튼 */}
                <button 
                  onClick={() => setIsWannabeModalOpen(true)}
                  className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full shadow-sm border border-gray-200 text-gray-500 hover:text-blue-600 transition-all"
                  title="워너비 포트폴리오 불러오기"
                >
                  <UserPlus className="w-4 h-4" />
                </button>
                <ComparisonChart />
              </div>

              {/* 자산 변화 계획 리포트 */}
              <div className="relative">
                {/* [요청] 계획 수정 설정 버튼 */}
                <button 
                  onClick={() => setIsPlanModalOpen(true)}
                  className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-white rounded-full shadow-sm border border-gray-200 text-gray-500 hover:text-blue-600 transition-all"
                  title="목표 계획 수정하기"
                >
                  <Settings className="w-4 h-4" />
                </button>
                <ProgressReport />
              </div>
            </div>

            {/* [New] 자산 도시 맵 (가독성 개선) */}
            <AssetCityMap />
          </TabsContent>

          {/* =====================================================================================
              2. 투자 포트폴리오 (Portfolio)
          ===================================================================================== */}
          <TabsContent value="portfolio" className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 좌측: 보유 종목 및 배당 (넓게) */}
              <div className="lg:col-span-2 space-y-6">
                <PortfolioTable />
                <DividendTable />
              </div>

              {/* 우측: [요청] 관심 종목 Tracking Embed 위치 */}
              <div className="flex flex-col gap-6">
                {/* 리밸런싱 시뮬레이터 */}
                <RebalancingSimulator />
                
                {/* TradingView Widget Placeholder */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 h-[400px] flex flex-col">
                   <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-gray-800 flex items-center gap-2">
                        <BarChart3 className="w-4 h-4" /> 관심 종목 Tracking
                      </h3>
                      <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">Live</span>
                   </div>
                   <div className="flex-1 bg-gray-50 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-sm">
                      {/* 실제 구현 시 여기에 iframe 등으로 차트 embed */}
                      TradingView Widget Area (Embed)
                   </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* =====================================================================================
              3. 자금 흐름 & 소비 (Cashflow) - 레이아웃 전면 수정
          ===================================================================================== */}
          {/* 3. 자금 흐름 & 소비 */}
          <TabsContent value="cashflow" className="space-y-6 animate-in fade-in duration-500">
            {/* 상단 섹션: 높이를 500px로 고정해서 비율 유지 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[520px]"> 
              
              {/* 좌측: 지출 방어선 (2/3 차지) */}
              <div className="lg:col-span-2 h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <BudgetChart />
              </div>

              {/* 우측: 소비 날씨 + 알림 (1/3 차지, 세로 배치) */}
              <div className="flex flex-col gap-6 h-full">
                
                {/* 1) 소비 날씨: 높이를 줄이고 고정함 (약 180px) */}
                <div className="h-[180px] shrink-0">
                  <SpendingWeather />
                </div>

                {/* 2) 알림 영역: 남은 공간을 다 채움 (flex-1) */}
                <div className="flex-1 bg-white p-5 rounded-xl shadow-sm border border-red-100 bg-gradient-to-br from-white to-red-50/30 overflow-hidden flex flex-col">
                  <div className="flex justify-between items-center mb-4 shrink-0">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2 text-sm">
                      <AlertCircle className="w-4 h-4 text-red-500" /> 고정 지출 알림
                    </h3>
                    <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full">D-5 주의</span>
                  </div>
                  
                  {/* 알림 리스트 (스크롤 가능) */}
                  <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                    <div className="flex justify-between items-center p-3 bg-white border border-red-200 rounded-lg shadow-sm">
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-gray-700">자동차 보험료</span>
                        <span className="text-[10px] text-gray-400">12.21 예정</span>
                      </div>
                      <span className="text-sm font-bold text-red-600">-150,000</span>
                    </div>
                    
                    <div className="flex justify-between items-center p-3 bg-white/60 border border-gray-200 rounded-lg">
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-gray-600">넷플릭스</span>
                        <span className="text-[10px] text-gray-400">12.25 예정</span>
                      </div>
                      <span className="text-sm text-gray-500">-17,000</span>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-white/60 border border-gray-200 rounded-lg">
                      <div className="flex flex-col">
                         <span className="text-xs font-medium text-gray-600">인터넷 요금</span>
                         <span className="text-[10px] text-gray-400">12.28 예정</span>
                      </div>
                      <span className="text-sm text-gray-500">-33,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 하단: 구매 시뮬레이터 */}
            <SpendingSimulator />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}