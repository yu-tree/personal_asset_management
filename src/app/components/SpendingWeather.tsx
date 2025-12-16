import { Cloud, CloudRain, Sun, CloudSnow, CloudDrizzle } from 'lucide-react';

interface SpendingStatus {
  weather: 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy';
  emoji: string;
  title: string;
  message: string;
  color: string;
  bgColor: string;
  percentage: number;
}

export function SpendingWeather() {
  // Calculate spending status
  const budget = 2000000;
  const spent = 1200000;
  const percentage = (spent / budget) * 100;

  const getWeatherStatus = (): SpendingStatus => {
    if (percentage <= 50) {
      return {
        weather: 'sunny',
        emoji: '☀️',
        title: '맑음',
        message: '완벽한 소비 상태예요!',
        color: 'text-yellow-600',
        bgColor: 'bg-yellow-50',
        percentage,
      };
    } else if (percentage <= 70) {
      return {
        weather: 'cloudy',
        emoji: '⛅',
        title: '구름 조금',
        message: '적절한 소비 페이스를 유지하고 있어요',
        color: 'text-blue-500',
        bgColor: 'bg-blue-50',
        percentage,
      };
    } else if (percentage <= 85) {
      return {
        weather: 'rainy',
        emoji: '🌧️',
        title: '흐림',
        message: '예산 사용에 주의가 필요해요',
        color: 'text-gray-600',
        bgColor: 'bg-gray-100',
        percentage,
      };
    } else if (percentage <= 100) {
      return {
        weather: 'stormy',
        emoji: '⛈️',
        title: '비',
        message: '예산 한계에 가까워지고 있어요!',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        percentage,
      };
    } else {
      return {
        weather: 'snowy',
        emoji: '❄️',
        title: '폭설',
        message: '예산을 초과했어요. 긴축이 필요해요!',
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        percentage,
      };
    }
  };

  const status = getWeatherStatus();

  const getWeatherIcon = () => {
    const iconClass = `w-16 h-16 ${status.color}`;
    switch (status.weather) {
      case 'sunny':
        return <Sun className={iconClass} />;
      case 'cloudy':
        return <Cloud className={iconClass} />;
      case 'rainy':
        return <CloudDrizzle className={iconClass} />;
      case 'stormy':
        return <CloudRain className={iconClass} />;
      case 'snowy':
        return <CloudSnow className={iconClass} />;
    }
  };

  return (
    <div className={`${status.bgColor} rounded-lg shadow-md p-6 border-2 border-opacity-20`}>
      <h3 className="text-xl mb-6">💸 소비 날씨</h3>

      <div className="flex flex-col items-center justify-center py-6">
        {/* Weather Icon */}
        <div className="mb-4 relative">
          {getWeatherIcon()}
          <span className="absolute -top-2 -right-2 text-4xl">{status.emoji}</span>
        </div>

        {/* Status Title */}
        <h4 className={`text-2xl mb-2 ${status.color}`}>{status.title}</h4>
        <p className="text-sm text-gray-600 text-center mb-6">{status.message}</p>

        {/* Progress Circle */}
        <div className="relative w-32 h-32 mb-4">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={`${2 * Math.PI * 56}`}
              strokeDashoffset={`${2 * Math.PI * 56 * (1 - status.percentage / 100)}`}
              className={status.color}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
            <p className={`text-2xl ${status.color}`}>
              {Math.round(status.percentage)}%
            </p>
            <p className="text-xs text-gray-500">사용</p>
          </div>
        </div>

        {/* Budget Info */}
        <div className="w-full space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">예산</span>
            <span className="text-gray-900">₩{budget.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">사용</span>
            <span className={status.color}>₩{spent.toLocaleString()}</span>
          </div>
          <div className="flex justify-between border-t pt-2">
            <span className="text-gray-600">잔여</span>
            <span className="text-green-600">
              ₩{(budget - spent).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 p-3 bg-white bg-opacity-50 rounded-lg w-full">
          <p className="text-xs text-gray-600 text-center">
            {status.percentage <= 70
              ? '👍 이대로만 유지하면 목표 달성!'
              : status.percentage <= 100
              ? '⚠️ 남은 기간 동안 절약 모드를 추천해요'
              : '🚨 다음 달부터는 계획적인 소비를 해봐요'}
          </p>
        </div>
      </div>
    </div>
  );
}
