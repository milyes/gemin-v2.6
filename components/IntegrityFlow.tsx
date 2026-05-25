
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Language } from '../types';
import { translations } from '../translations';

interface Props {
  lang: Language;
}

const IntegrityFlow: React.FC<Props> = ({ lang }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const t = translations[lang];

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = 200;
    const padding = 50;

    const stages = [
      { id: 'src', label: t.sourceCode, x: padding, y: height/2 },
      { id: 'cert', label: t.certification, x: width/3, y: height/2 },
      { id: 'int', label: t.integrityCalc, x: (width/3) * 2, y: height/2 },
      { id: 'out', label: t.artifacts, x: width - padding, y: height/2 }
    ];

    if (t.dir === 'rtl') {
      stages.forEach(s => s.x = width - s.x);
    }

    svg.selectAll("line")
      .data(stages.slice(0, -1))
      .enter()
      .append("line")
      .attr("x1", d => d.x)
      .attr("y1", d => d.y)
      .attr("x2", (d, i) => stages[i+1].x)
      .attr("y2", (d, i) => stages[i+1].y)
      .attr("stroke", "#2563eb")
      .attr("stroke-width", 2)
      .attr("stroke-dasharray", "5,5")
      .append("animate")
      .attr("attributeName", "stroke-dashoffset")
      .attr("from", "100")
      .attr("to", "0")
      .attr("dur", "2s")
      .attr("repeatCount", "indefinite");

    const nodes = svg.selectAll("g")
      .data(stages)
      .enter()
      .append("g")
      .attr("transform", d => `translate(${d.x},${d.y})`);

    nodes.append("circle")
      .attr("r", 8)
      .attr("fill", "white")
      .attr("stroke", "#2563eb")
      .attr("stroke-width", 3);

    nodes.append("text")
      .attr("y", -20)
      .attr("text-anchor", "middle")
      .attr("fill", "#64748b")
      .attr("font-size", "10px")
      .attr("font-weight", "600")
      .attr("font-family", "monospace")
      .text(d => d.label);

  }, [lang, t]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm" dir={t.dir}>
      <h3 className={`text-sm font-bold text-slate-700 uppercase tracking-widest mb-4 flex items-center ${t.dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
        <i className={`${t.dir === 'rtl' ? 'ml-2' : 'mr-2'} fa-solid fa-diagram-project text-blue-600`}></i>
        {t.flowTitle}
      </h3>
      <svg ref={svgRef} className="w-full h-[200px]" />
      <div className="mt-4 text-[10px] font-mono text-slate-400 text-center">
        PIPELINE ID: CORE-INT-G26-7713178
      </div>
    </div>
  );
};

export default IntegrityFlow;
