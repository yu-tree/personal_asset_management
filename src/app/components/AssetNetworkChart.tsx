import { useEffect, useRef, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

interface NodeData {
  id: string;
  name: string;
  val: number;
  color: string;
  group: string;
}

interface LinkData {
  source: string;
  target: string;
}

const data = {
  nodes: [
    // Center node
    { id: 'total', name: '총 자산\n₩52.4M', val: 100, color: '#6366f1', group: 'center' },
    
    // Main categories
    { id: 'stocks', name: '주식\n₩31.4M', val: 60, color: '#3b82f6', group: 'main' },
    { id: 'realestate', name: '부동산\n₩21M', val: 40, color: '#10b981', group: 'main' },
    { id: 'savings', name: '예금\n₩42M', val: 80, color: '#f59e0b', group: 'main' },
    { id: 'crypto', name: '암호화폐\n₩15.7M', val: 30, color: '#ef4444', group: 'main' },
    { id: 'bonds', name: '채권\n₩10.5M', val: 20, color: '#8b5cf6', group: 'main' },
    
    // Sub-items for stocks
    { id: 'samsung', name: '삼성전자\n₩3.6M', val: 15, color: '#93c5fd', group: 'sub' },
    { id: 'kakao', name: '카카오\n₩1.44M', val: 10, color: '#93c5fd', group: 'sub' },
    { id: 'naver', name: 'NAVER\n₩4.75M', val: 18, color: '#93c5fd', group: 'sub' },
    
    // Sub-items for savings
    { id: 'checking', name: '입출금\n₩20M', val: 30, color: '#fcd34d', group: 'sub' },
    { id: 'deposit', name: '정기예금\n₩22M', val: 35, color: '#fcd34d', group: 'sub' },
    
    // Sub-items for crypto
    { id: 'btc', name: '비트코인\n₩10M', val: 20, color: '#fca5a5', group: 'sub' },
    { id: 'eth', name: '이더리움\n₩5.7M', val: 10, color: '#fca5a5', group: 'sub' },
  ] as NodeData[],
  links: [
    // Main connections
    { source: 'total', target: 'stocks' },
    { source: 'total', target: 'realestate' },
    { source: 'total', target: 'savings' },
    { source: 'total', target: 'crypto' },
    { source: 'total', target: 'bonds' },
    
    // Sub connections
    { source: 'stocks', target: 'samsung' },
    { source: 'stocks', target: 'kakao' },
    { source: 'stocks', target: 'naver' },
    { source: 'savings', target: 'checking' },
    { source: 'savings', target: 'deposit' },
    { source: 'crypto', target: 'btc' },
    { source: 'crypto', target: 'eth' },
  ] as LinkData[],
};

export function AssetNetworkChart() {
  const graphRef = useRef<any>();
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const handleResize = () => {
      const container = document.getElementById('network-container');
      if (container) {
        setDimensions({
          width: container.offsetWidth,
          height: 600,
        });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl mb-4">자산 구조 맵</h3>
      <p className="text-sm text-gray-600 mb-4">
        노드를 클릭하거나 드래그해서 자산 구조를 탐색하세요
      </p>
      
      <div id="network-container" className="border rounded-lg overflow-hidden bg-gray-50">
        <ForceGraph2D
          ref={graphRef}
          graphData={data}
          width={dimensions.width}
          height={dimensions.height}
          nodeLabel="name"
          nodeVal="val"
          nodeColor="color"
          nodeCanvasObject={(node: any, ctx, globalScale) => {
            const label = node.name;
            const fontSize = node.group === 'center' ? 14 : node.group === 'main' ? 12 : 10;
            ctx.font = `${fontSize}px Sans-Serif`;
            
            const size = node.val / 3;
            
            // Draw node circle
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
            ctx.fillStyle = node.color;
            ctx.fill();
            
            // Add border for center node
            if (node.group === 'center') {
              ctx.strokeStyle = '#4f46e5';
              ctx.lineWidth = 3;
              ctx.stroke();
            }
            
            // Draw text
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#ffffff';
            
            const lines = label.split('\n');
            lines.forEach((line: string, i: number) => {
              ctx.fillText(
                line,
                node.x,
                node.y + (i - lines.length / 2 + 0.5) * (fontSize + 2)
              );
            });
          }}
          linkColor={() => '#d1d5db'}
          linkWidth={2}
          d3VelocityDecay={0.3}
          cooldownTicks={100}
          onNodeClick={(node: any) => {
            // Optionally handle node clicks
            console.log('Node clicked:', node);
          }}
        />
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-indigo-500 border-2 border-indigo-700"></div>
          <span>총 자산</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span>주식</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span>부동산</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span>예금</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span>암호화폐</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-500"></div>
          <span>채권</span>
        </div>
      </div>
    </div>
  );
}
