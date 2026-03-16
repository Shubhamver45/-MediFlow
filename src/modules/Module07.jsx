import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { C, F } from '../data';
import { useData } from '../DataContext';
import { Card, CardDark, CustomTooltip, SectionTitle } from '../Components';

export default function Module07() {
  const { data } = useData();
  const { pipelineNodes: PIPELINE_NODES, infraStats: INFRA_STATS, costPieData: COST_PIE_DATA, awsServices: AWS_SERVICES } = data;
  return (
    <div>
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '35% 65%', gap: 16, marginBottom: 24 }}>
        {/* ═══ LEFT COLUMN: Stats + Pie + AWS Services ═══ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Infrastructure Stats */}
          <Card className="anim-up">
            <SectionTitle>Infrastructure Stats</SectionTitle>
            <div style={{ display: 'grid', gap: 8 }}>
              {INFRA_STATS.map(s => (
                <div key={s.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '6px 0', borderBottom: `1px solid ${C.cardBorder}20`,
                }}>
                  <span style={{ fontFamily: F.body, fontSize: 12, color: C.muted }}>{s.label}</span>
                  <span style={{ fontFamily: F.display, fontSize: 14, fontWeight: 700, color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Cost Pie Chart */}
          <Card className="anim-up-1">
            <SectionTitle>Monthly Cost Breakdown</SectionTitle>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={COST_PIE_DATA}
                  cx="50%" cy="50%"
                  outerRadius={62} innerRadius={36}
                  dataKey="value" paddingAngle={3}
                >
                  {COST_PIE_DATA.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 8, flexWrap: 'wrap' }}>
              {COST_PIE_DATA.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
                  <span style={{ fontFamily: F.body, fontSize: 10, color: C.muted }}>{d.name} (${d.value})</span>
                </div>
              ))}
            </div>
          </Card>

          {/* AWS Services */}
          <CardDark className="anim-up-2">
            <div style={{ fontFamily: F.display, fontSize: 14, fontWeight: 700, color: C.mint, marginBottom: 12 }}>
              Key AWS Services
            </div>
            {AWS_SERVICES.map(svc => (
              <div key={svc} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 0',
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%', background: C.mint,
                  animation: 'pulse 2s ease infinite', display: 'inline-block',
                }} />
                <span style={{ fontFamily: F.body, fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>
                  {svc}
                </span>
              </div>
            ))}
          </CardDark>
        </div>

        {/* ═══ RIGHT COLUMN: Pipeline Flow ═══ */}
        <Card className="anim-up" style={{ alignSelf: 'start' }}>
          <SectionTitle>AWS Data Pipeline Architecture</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {PIPELINE_NODES.map((node, i) => (
              <React.Fragment key={node.name}>
                {/* Node card */}
                <div
                  style={{
                    width: '100%', maxWidth: 420, padding: '14px 18px',
                    background: C.pageBg, border: `1.5px solid ${node.color}44`,
                    borderRadius: 12, transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: 14,
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${node.color}99`;
                    e.currentTarget.style.background = '#fff';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = `${node.color}44`;
                    e.currentTarget.style.background = C.pageBg;
                  }}
                >
                  <span style={{ fontSize: 24 }}>{node.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: F.body, fontSize: 13, fontWeight: 700, color: node.color }}>
                      {node.name}
                    </div>
                    <div style={{ fontFamily: F.body, fontSize: 11, color: C.muted, marginTop: 1 }}>
                      {node.desc}
                    </div>
                    <div style={{ fontFamily: F.body, fontSize: 11, color: C.mint, marginTop: 2 }}>
                      ● {node.detail}
                    </div>
                  </div>
                  <span style={{
                    padding: '2px 8px', borderRadius: 6, fontSize: 9, fontWeight: 600,
                    fontFamily: F.body, background: `${C.mint}15`, color: C.mint,
                  }}>Active</span>
                </div>

                {/* Connector */}
                {i < PIPELINE_NODES.length - 1 && (
                  <div style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center',
                    height: 32,
                  }}>
                    <div style={{
                      width: 1.5, flex: 1,
                      background: `linear-gradient(${node.color}, ${PIPELINE_NODES[i + 1].color})`,
                    }} />
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: PIPELINE_NODES[i + 1].color,
                      animation: 'connectorPulse 2s ease infinite',
                      flexShrink: 0,
                    }} />
                    <div style={{
                      width: 1.5, height: 6,
                      background: PIPELINE_NODES[i + 1].color,
                    }} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
