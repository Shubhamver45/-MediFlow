import React, { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Cell,
} from 'recharts';
import { C, F } from '../data';
import { useData } from '../DataContext';
import { Card, CustomTooltip, SectionTitle, capacityColor } from '../Components';

const BED_COLORS = {
  occupied: { bg: '#e8455a20', border: '#e8455a88', text: C.danger },
  available: { bg: '#72e4a020', border: '#72e4a088', text: C.mint },
  maintenance: { bg: '#f5a62320', border: '#f5a62388', text: C.warning },
  reserved: { bg: '#0d9baa20', border: '#0d9baa88', text: C.info },
};

const BED_LEGEND = [
  { label: 'Occupied', color: C.danger },
  { label: 'Available', color: C.mint },
  { label: 'Maintenance', color: C.warning },
  { label: 'Reserved', color: C.info },
];

function surgeColor(v) {
  if (v > 80) return C.danger;
  if (v >= 60) return C.warning;
  return C.primary;
}

function statusBadge(status) {
  const map = {
    Optimal: { bg: `${C.mint}18`, color: C.mint },
    Understaffed: { bg: `${C.danger}15`, color: C.danger },
    Overstaffed: { bg: `${C.warning}18`, color: C.warning },
  };
  const s = map[status] || map.Optimal;
  return (
    <span style={{
      background: s.bg, color: s.color, padding: '3px 10px',
      borderRadius: 8, fontSize: 10, fontWeight: 600, fontFamily: F.body,
    }}>{status}</span>
  );
}

export default function Module04() {
  const { data } = useData();
  const { beds: BEDS, deptCapacity: DEPT_CAPACITY, surgeData: SURGE_DATA, staffData: STAFF_DATA } = data;
  const bedSummary = useMemo(() => {
    const counts = { occupied: 0, available: 0, maintenance: 0, reserved: 0 };
    BEDS.forEach(b => counts[b.status]++);
    return counts;
  }, [BEDS]);

  return (
    <div>
      {/* ═══ LIVE BED GRID ═══ */}
      <Card className="anim-up" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <SectionTitle>Live Bed Grid</SectionTitle>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {BED_LEGEND.map(l => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: `${l.color}30`, border: `1.5px solid ${l.color}88` }} />
                <span style={{ fontSize: 10, fontFamily: F.body, color: C.muted }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(38px, 1fr))',
          gap: 6, marginBottom: 16,
        }}>
          {BEDS.map(bed => {
            const bc = BED_COLORS[bed.status];
            return (
              <div
                key={bed.id}
                title={`Bed ${bed.id} — ${bed.status}`}
                style={{
                  height: 36, borderRadius: 8,
                  background: bc.bg, border: `1.5px solid ${bc.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: F.mono, fontSize: 11, fontWeight: 500,
                  color: bc.text, cursor: 'default',
                  transition: 'transform 0.15s, box-shadow 0.15s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.12)';
                  e.currentTarget.style.boxShadow = `0 0 10px ${bc.border}`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {bed.id}
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }} className="mf-kpi-grid">
          {[
            { label: 'Total', value: 50, color: C.primary },
            { label: 'Available', value: bedSummary.available, color: C.mint },
            { label: 'Occupied', value: bedSummary.occupied, color: C.danger },
            { label: 'Occupancy', value: `${Math.round((bedSummary.occupied / 50) * 100)}%`, color: C.warning },
          ].map(s => (
            <div key={s.label} style={{
              textAlign: 'center', padding: '10px 8px',
              background: `${s.color}08`, borderRadius: 10,
              border: `1px solid ${s.color}22`,
            }}>
              <div style={{ fontFamily: F.display, fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 700, color: s.color }}>
                {s.value}
              </div>
              <div style={{ fontFamily: F.body, fontSize: 10, color: C.muted, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* ═══ DEPARTMENT CAPACITY + PREDICTED SURGE ═══ */}
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        {/* Department Capacity */}
        <Card className="anim-up-1">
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
              </div>
            );
          })}
        </Card>

        {/* Predicted Surge */}
        <Card className="anim-up-2">
          <SectionTitle>Predicted Patient Surge</SectionTitle>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={SURGE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.cardBorder} />
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: C.muted, fontFamily: F.body }} />
              <YAxis tick={{ fontSize: 10, fill: C.muted, fontFamily: F.body }} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={80} stroke={C.danger} strokeDasharray="6 4" strokeWidth={1.5} label={{ value: 'Capacity Warning', fill: C.danger, fontSize: 9, fontFamily: F.body }} />
              <Bar dataKey="patients" radius={[4, 4, 0, 0]} barSize={16}>
                {SURGE_DATA.map((d, i) => (
                  <Cell key={i} fill={surgeColor(d.patients)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{
            marginTop: 10, padding: '8px 12px', borderRadius: 8,
            background: `${C.warning}10`, fontFamily: F.body, fontSize: 12, color: C.warning,
          }}>
            ⚡ Peak: 4PM–6PM · Predicted: 91 patients
          </div>
        </Card>
      </div>

      {/* ═══ STAFF ALLOCATION TABLE ═══ */}
      <Card className="anim-up-3">
        <SectionTitle>Staff Allocation</SectionTitle>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
            <thead>
              <tr>
                {['Department', 'Shift', 'Doctors', 'Nurses', 'Ratio', 'Status'].map(h => (
                  <th key={h} style={{
                    padding: '10px 12px', textAlign: 'left',
                    fontSize: 11, fontFamily: F.body, fontWeight: 600, color: C.muted,
                    borderBottom: `1px solid ${C.cardBorder}`,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {STAFF_DATA.map(s => (
                <tr key={s.dept}>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, fontWeight: 500, color: C.bodyText }}>{s.dept}</td>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, color: C.muted }}>{s.shift}</td>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, fontWeight: 600, color: C.primary }}>{s.doctors}</td>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, fontWeight: 600, color: C.primary }}>{s.nurses}</td>
                  <td style={{ padding: '10px 12px', fontFamily: F.mono, fontSize: 12, color: C.muted }}>1:{Math.round(s.nurses / s.doctors)}</td>
                  <td style={{ padding: '10px 12px' }}>{statusBadge(s.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
