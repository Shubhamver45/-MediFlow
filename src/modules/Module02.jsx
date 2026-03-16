import React, { useState, useMemo } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell,
} from 'recharts';
import { C, F } from '../data';
import { useData } from '../DataContext';
import { Card, CustomTooltip, SectionTitle } from '../Components';

const RISK_COLS = ['low', 'med', 'high', 'crit'];
const RISK_LABELS = ['Low', 'Medium', 'High', 'Critical'];

function heatColor(v) {
  if (v > 30) return '#e8455a';
  if (v > 20) return '#e8455a66';
  if (v > 10) return '#f5a62355';
  return '#72e4a033';
}

function riskBarColor(v) {
  if (v > 70) return C.danger;
  if (v >= 40) return C.warning;
  return C.mint;
}

export default function Module02() {
  const { data } = useData();
  const { readmissionTrend: READMISSION_TREND, riskHeatmap: RISK_HEATMAP, highRiskPatients: HIGH_RISK_PATIENTS, procedureComparison: PROCEDURE_COMPARISON } = data;
  const [sortCol, setSortCol] = useState('risk');
  const [sortDir, setSortDir] = useState(-1);

  const sorted = useMemo(() => {
    return [...HIGH_RISK_PATIENTS].sort((a, b) => {
      const av = a[sortCol], bv = b[sortCol];
      return (av > bv ? 1 : av < bv ? -1 : 0) * sortDir;
    });
  }, [sortCol, sortDir]);

  const handleSort = (col) => {
    if (col === sortCol) setSortDir(d => d * -1);
    else { setSortCol(col); setSortDir(-1); }
  };

  const cols = [
    { key: 'id', label: 'Patient ID' },
    { key: 'age', label: 'Age' },
    { key: 'dept', label: 'Department' },
    { key: 'procedure', label: 'Procedure' },
    { key: 'risk', label: 'Risk Score' },
    { key: 'days', label: 'Days Since Discharge' },
  ];

  return (
    <div>
      {/* ═══ READMISSION TREND + RISK HEATMAP ═══ */}
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '65% 35%', gap: 16, marginBottom: 24 }}>
        {/* Area Chart */}
        <Card className="anim-up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <SectionTitle>Readmission Trend (6 Months)</SectionTitle>
            <span style={{
              background: `${C.danger}15`, color: C.danger, padding: '3px 10px',
              borderRadius: 8, fontSize: 11, fontWeight: 600, fontFamily: F.body,
            }}>Target: 15%</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={READMISSION_TREND}>
              <defs>
                <linearGradient id="readmitGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.primary} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.cardBorder} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.muted, fontFamily: F.body }} />
              <YAxis domain={[10, 18]} tick={{ fontSize: 10, fill: C.muted, fontFamily: F.body }} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={15} stroke={C.danger} strokeDasharray="6 4" strokeWidth={1.5} label={{ value: '15% Target', fill: C.danger, fontSize: 10, fontFamily: F.body }} />
              <Area type="monotone" dataKey="rate" stroke={C.primary} strokeWidth={2.5} fill="url(#readmitGrad)" dot={{ r: 4, fill: C.primary, stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Risk Heatmap */}
        <Card className="anim-up-1">
          <SectionTitle>Risk Heatmap (Age × Risk Level)</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(4, 1fr)', gap: 3, marginBottom: 12 }}>
            {/* Header */}
            <div />
            {RISK_LABELS.map(l => (
              <div key={l} style={{ textAlign: 'center', fontSize: 9, fontFamily: F.body, color: C.muted, fontWeight: 600, padding: '4px 0' }}>
                {l}
              </div>
            ))}
            {/* Rows */}
            {RISK_HEATMAP.map(row => (
              <React.Fragment key={row.age}>
                <div style={{ fontSize: 10, fontFamily: F.body, color: C.bodyText, display: 'flex', alignItems: 'center', fontWeight: 500 }}>
                  {row.age}
                </div>
                {RISK_COLS.map(col => (
                  <div key={col} style={{
                    background: heatColor(row[col]),
                    borderRadius: 6, padding: '8px 4px',
                    textAlign: 'center', fontSize: 10, fontWeight: 600,
                    fontFamily: F.mono, color: row[col] > 30 ? '#fff' : C.bodyText,
                  }}>
                    {row[col]}%
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
          {/* Legend */}
          <div style={{
            height: 8, borderRadius: 4, marginTop: 8,
            background: `linear-gradient(90deg, ${C.mint}, ${C.warning}, ${C.danger})`,
          }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
            <span style={{ fontSize: 9, color: C.muted, fontFamily: F.body }}>Low Risk</span>
            <span style={{ fontSize: 9, color: C.muted, fontFamily: F.body }}>High Risk</span>
          </div>
        </Card>
      </div>

      {/* ═══ HIGH-RISK PATIENT TABLE ═══ */}
      <Card className="anim-up-2" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
          <SectionTitle>High-Risk Patients</SectionTitle>
          <button
            aria-label="Export CSV"
            style={{
              padding: '6px 14px', borderRadius: 10, cursor: 'pointer',
              border: `1px solid ${C.cardBorder}`, background: 'transparent',
              fontSize: 11, fontFamily: F.body, fontWeight: 500, color: C.primary,
            }}
          >Export CSV</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
            <thead>
              <tr>
                {cols.map(c => (
                  <th
                    key={c.key}
                    onClick={() => handleSort(c.key)}
                    style={{
                      padding: '10px 12px', textAlign: 'left', cursor: 'pointer',
                      fontSize: 11, fontFamily: F.body, fontWeight: 600, color: C.muted,
                      borderBottom: `1px solid ${C.cardBorder}`, whiteSpace: 'nowrap',
                      userSelect: 'none',
                    }}
                  >
                    {c.label} {sortCol === c.key ? (sortDir === -1 ? '↓' : '↑') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map(p => (
                <tr key={p.id}>
                  <td style={{ padding: '10px 12px', fontFamily: F.mono, fontWeight: 700, color: C.primary, fontSize: 12 }}>{p.id}</td>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, color: C.bodyText }}>{p.age}</td>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, color: C.bodyText }}>{p.dept}</td>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, color: C.bodyText }}>{p.procedure}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 6, background: `${riskBarColor(p.risk)}20`, borderRadius: 3, overflow: 'hidden', minWidth: 60 }}>
                        <div style={{ width: `${p.risk}%`, height: '100%', background: riskBarColor(p.risk), borderRadius: 3 }} />
                      </div>
                      <span style={{ fontFamily: F.mono, fontSize: 11, fontWeight: 600, color: riskBarColor(p.risk), minWidth: 30 }}>{p.risk}%</span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px', fontFamily: F.body, fontSize: 12, color: C.muted }}>{p.days}d</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ═══ PROCEDURE COMPARISON ═══ */}
      <Card className="anim-up-3">
        <SectionTitle>Procedure Comparison — Discharges vs Readmissions</SectionTitle>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={PROCEDURE_COMPARISON} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.cardBorder} />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: C.muted, fontFamily: F.body }} />
            <YAxis tick={{ fontSize: 10, fill: C.muted, fontFamily: F.body }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="discharges" name="Total Discharges" fill={`${C.primary}99`} radius={[4, 4, 0, 0]} barSize={18} />
            <Bar dataKey="readmissions" name="Readmissions" fill={C.danger} radius={[4, 4, 0, 0]} barSize={18} />
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: 20, marginTop: 10, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: `${C.primary}99` }} />
            <span style={{ fontSize: 11, color: C.muted, fontFamily: F.body }}>Total Discharges</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: C.danger }} />
            <span style={{ fontSize: 11, color: C.muted, fontFamily: F.body }}>Readmissions</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
