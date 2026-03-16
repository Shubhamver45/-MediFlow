import React, { useState } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { C, F } from '../data';
import { useData } from '../DataContext';
import { Card, CardDark, CustomTooltip, CountUp, SectionTitle, capacityColor } from '../Components';

const VOLUME_LINES = [
  { key: 'Emergency', color: C.danger },
  { key: 'Cardiology', color: C.primary },
  { key: 'Oncology', color: C.warning },
  { key: 'Ortho', color: C.mint },
  { key: 'Neurology', color: C.info },
];

function alosColor(days) {
  if (days > 5) return C.danger;
  if (days >= 3.5) return C.warning;
  return C.primary;
}

export default function Module01() {
  const { data } = useData();
  const { dashboardKpis: DASHBOARD_KPIS, patientVolume: PATIENT_VOLUME_DATA, liveAlerts: LIVE_ALERTS, alosData: ALOS_DATA, deptCapacity: DEPT_CAPACITY } = data;
  const [volumeRange, setVolumeRange] = useState('30D');

  return (
    <div>
      {/* ═══ KPI ROW ═══ */}
      <div className="mf-kpi-grid" style={{ marginBottom: 24 }}>
        {DASHBOARD_KPIS.map((kpi, i) => (
          <Card key={kpi.label} className={`anim-up-${i + 1}`} style={{ paddingBottom: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: F.body, fontSize: 'clamp(11px, 1.2vw, 12px)', color: C.muted, fontWeight: 500 }}>
                  {kpi.label}
                </div>
                <div style={{
                  fontFamily: F.display,
                  fontSize: 'clamp(24px, 3vw, 30px)',
                  fontWeight: 800, color: kpi.color, marginTop: 6,
                }}>
                  <CountUp end={kpi.value} decimals={kpi.suffix === ' d' || kpi.suffix === '%' ? 1 : 0} />{kpi.suffix}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                  <span style={{ fontSize: 11, color: kpi.trendUp ? C.mint : C.danger, fontFamily: F.body }}>
                    {kpi.trendUp ? '▲' : '▼'} {kpi.trend}
                  </span>
                </div>
              </div>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: `${kpi.color}15`, fontSize: 18,
              }}>{kpi.icon}</div>
            </div>
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
              background: kpi.color,
            }} />
          </Card>
        ))}
      </div>

      {/* ═══ PATIENT VOLUME + LIVE ALERTS ═══ */}
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '65% 35%', gap: 16, marginBottom: 24 }}>
        <Card className="anim-up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 8 }}>
            <SectionTitle>Patient Volume Trend</SectionTitle>
            <div style={{ display: 'flex', gap: 4 }}>
              {['7D', '30D', '90D'].map(r => (
                <button
                  key={r} onClick={() => setVolumeRange(r)}
                  aria-label={`Show ${r} range`}
                  style={{
                    padding: '4px 10px', borderRadius: 10, border: 'none', cursor: 'pointer',
                    fontSize: 11, fontFamily: F.body, fontWeight: 600,
                    background: volumeRange === r ? C.primary : 'transparent',
                    color: volumeRange === r ? '#fff' : C.muted,
                  }}
                >{r}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <LineChart data={PATIENT_VOLUME_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.cardBorder} />
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: C.muted, fontFamily: F.body }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted, fontFamily: F.body }} />
              <Tooltip content={<CustomTooltip />} />
              {VOLUME_LINES.map(l => (
                <Line key={l.key} type="monotone" dataKey={l.key} stroke={l.color} strokeWidth={2.5} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
            {VOLUME_LINES.map(l => (
              <div key={l.key} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 16, height: 2.5, background: l.color, borderRadius: 2 }} />
                <span style={{ fontSize: 11, color: C.muted, fontFamily: F.body }}>{l.key}</span>
              </div>
            ))}
          </div>
        </Card>

        <CardDark className="anim-up-1">
          <div style={{ fontFamily: F.display, fontSize: 15, fontWeight: 700, color: C.mint, marginBottom: 14 }}>
            ⚡ Live System Alerts
          </div>
          {LIVE_ALERTS.map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, alignItems: 'flex-start' }}>
              <span style={{
                width: 9, height: 9, borderRadius: '50%', background: a.color,
                flexShrink: 0, marginTop: 3, display: 'inline-block',
                animation: a.newest ? 'pulse 2s ease infinite' : 'none',
              }} />
              <div>
                <div style={{ fontFamily: F.body, fontSize: 12, color: 'rgba(255,255,255,0.85)', lineHeight: 1.4 }}>
                  {a.msg}
                </div>
                <div style={{ fontFamily: F.body, fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>
                  {a.time}
                </div>
              </div>
            </div>
          ))}
        </CardDark>
      </div>

      {/* ═══ ALOS + DEPARTMENT CAPACITY ═══ */}
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card className="anim-up-2">
          <SectionTitle>Avg Length of Stay by Department</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ALOS_DATA} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.cardBorder} horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 10, fill: C.muted, fontFamily: F.body }} unit=" d" />
              <YAxis dataKey="dept" type="category" tick={{ fontSize: 11, fill: C.bodyText, fontFamily: F.body }} width={80} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="days" radius={[0, 5, 5, 0]} barSize={14}>
                {ALOS_DATA.map((d, i) => (
                  <Cell key={i} fill={alosColor(d.days)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="anim-up-3">
          <SectionTitle>Department Capacity</SectionTitle>
          {DEPT_CAPACITY.map(d => {
            const pct = Math.round((d.occupied / d.total) * 100);
            const color = capacityColor(pct);
            return (
              <div key={d.dept} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontFamily: F.body, fontSize: 12, color: C.bodyText, fontWeight: 500 }}>{d.dept}</span>
                  <span style={{ fontFamily: F.body, fontSize: 12, color, fontWeight: 600 }}>{pct}%</span>
                </div>
                <div style={{ height: 8, background: `${color}15`, borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{
                    width: `${pct}%`, height: '100%', background: color, borderRadius: 4,
                    animation: pct > 85 ? 'redGlow 2.5s ease infinite' : 'none',
                    transition: 'width 0.6s ease',
                  }} />
                </div>
                <div style={{ fontFamily: F.body, fontSize: 11, color: C.muted, marginTop: 2 }}>
                  {d.occupied} / {d.total} beds occupied
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </div>
  );
}
