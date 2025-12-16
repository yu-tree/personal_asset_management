import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { sankey, sankeyLinkHorizontal, SankeyGraph, SankeyNode, SankeyLink } from 'd3-sankey';

interface NodeData {
  name: string;
}

interface LinkData {
  source: number;
  target: number;
  value: number;
}

export function SankeyDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 400;
    const margin = { top: 10, right: 10, bottom: 10, left: 10 };

    const data: SankeyGraph<NodeData, LinkData> = {
      nodes: [
        { name: '월급' },
        { name: '기타수입' },
        { name: '생활비' },
        { name: '통신비' },
        { name: '저축' },
        { name: '투자' },
        { name: '여가' },
      ],
      links: [
        { source: 0, target: 2, value: 1200 },
        { source: 0, target: 3, value: 80 },
        { source: 0, target: 4, value: 800 },
        { source: 0, target: 5, value: 500 },
        { source: 0, target: 6, value: 300 },
        { source: 1, target: 5, value: 200 },
      ],
    };

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const sankeyGenerator = sankey<NodeData, LinkData>()
      .nodeWidth(15)
      .nodePadding(10)
      .extent([[margin.left, margin.top], [width - margin.right, height - margin.bottom]]);

    const { nodes, links } = sankeyGenerator(data);

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    // Links
    svg.append('g')
      .selectAll('path')
      .data(links)
      .join('path')
      .attr('d', sankeyLinkHorizontal() as any)
      .attr('stroke', (d: any) => color(d.source.name))
      .attr('stroke-width', (d: any) => Math.max(1, d.width))
      .attr('fill', 'none')
      .attr('opacity', 0.5);

    // Nodes
    svg.append('g')
      .selectAll('rect')
      .data(nodes)
      .join('rect')
      .attr('x', (d: any) => d.x0)
      .attr('y', (d: any) => d.y0)
      .attr('height', (d: any) => d.y1 - d.y0)
      .attr('width', (d: any) => d.x1 - d.x0)
      .attr('fill', (d: any) => color(d.name))
      .attr('opacity', 0.8);

    // Labels
    svg.append('g')
      .selectAll('text')
      .data(nodes)
      .join('text')
      .attr('x', (d: any) => d.x0 < width / 2 ? d.x1 + 6 : d.x0 - 6)
      .attr('y', (d: any) => (d.y1 + d.y0) / 2)
      .attr('dy', '0.35em')
      .attr('text-anchor', (d: any) => d.x0 < width / 2 ? 'start' : 'end')
      .text((d: any) => d.name)
      .style('font-size', '12px')
      .style('fill', '#333');

  }, []);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl mb-4">자금 흐름 (Sankey Diagram)</h3>
      <div className="overflow-x-auto">
        <svg ref={svgRef} width="800" height="400" />
      </div>
    </div>
  );
}
