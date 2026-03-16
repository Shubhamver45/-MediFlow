import React, { useState } from 'react';
import { C, F } from '../data';
import { useData } from '../DataContext';
import { Card, SectionTitle } from '../Components';

const FILTER_TABS = ['All', 'Success', 'Warning', 'Failed'];

function statusColor(s) {
  if (s === 'Failed') return C.danger;
  if (s === 'Warning') return C.warning;
  return C.mint;
}

export default function Module06() {
  const { data } = useData();
  const { complianceChecklist: COMPLIANCE_CHECKLIST, accessMatrix: ACCESS_MATRIX, auditLog: AUDIT_LOG } = data;
  const [auditFilter, setAuditFilter] = useState('All');

  const filteredLog = auditFilter === 'All'
    ? AUDIT_LOG
    : AUDIT_LOG.filter(l => l.status === auditFilter);

  /* SVG gauge math — computed from data */
  const score = Math.round((COMPLIANCE_CHECKLIST.filter(c => c.passed).length / COMPLIANCE_CHECKLIST.length) * 100);
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);

  return (
    <div>
      {/* ═══ SCORE GAUGE + CHECKLIST ═══ */}
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginBottom: 24 }}>
        {/* HIPAA Score Gauge */}
        <Card className="anim-up" style={{
          background: `linear-gradient(135deg, ${C.mint}, #4dd490)`,
          border: 'none',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: 24,
        }}>
          {/* Override the top bar to be transparent on this card */}
          <svg width={130} height={130} viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(0,47,52,0.2)" strokeWidth={8} />
            <circle
              cx="60" cy="60" r={r} fill="none"
              stroke={C.sidebar} strokeWidth={8}
              strokeDasharray={circ} strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <div style={{
            position: 'absolute', fontFamily: F.display, fontSize: 22, fontWeight: 800,
            color: C.sidebar,
          }}>{score}%</div>
          <div style={{
            fontFamily: F.body, fontSize: 8, fontWeight: 600, color: C.sidebar,
            letterSpacing: 2, textTransform: 'uppercase', marginTop: 10,
          }}>HIPAA SCORE</div>
          <div style={{ fontFamily: F.body, fontSize: 11, color: 'rgba(0,47,52,0.7)', marginTop: 6 }}>
            5/6 checks passed
          </div>
          <div style={{ fontFamily: F.body, fontSize: 10, color: 'rgba(0,47,52,0.5)', marginTop: 2 }}>
            Last audit: 2h ago
          </div>
        </Card>

        {/* Security Checklist */}
        <Card className="anim-up-1">
          <SectionTitle>Security Checklist</SectionTitle>
          <div style={{ display: 'grid', gap: 8 }}>
            {COMPLIANCE_CHECKLIST.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 14px', borderRadius: 10, gap: 8,
                  background: item.passed ? 'transparent' : `${C.warning}08`,
                  borderLeft: item.passed ? '3px solid transparent' : `3px solid ${C.warning}`,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
                  <span style={{
                    fontFamily: F.body, fontSize: 12,
                    color: item.passed ? C.bodyText : C.warning, fontWeight: 500,
                  }}>
                    {item.passed ? '✅' : '⚠️'} {item.label}
                  </span>
                  {item.warn && (
                    <span style={{ fontFamily: F.body, fontSize: 10, color: C.warning, marginLeft: 22 }}>
                      {item.warn}
                    </span>
                  )}
                </div>
                <span style={{
                  padding: '2px 8px', borderRadius: 6, fontSize: 9, fontWeight: 700,
                  fontFamily: F.body,
                  background: item.passed ? `${C.mint}15` : `${C.warning}15`,
                  color: item.passed ? C.mint : C.warning,
                }}>
                  {item.passed ? 'PASS' : 'ACTION'}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* ═══ ROLE-BASED ACCESS MATRIX ═══ */}
      <Card className="anim-up-2" style={{ marginBottom: 24 }}>
        <SectionTitle>Role-Based Access Matrix</SectionTitle>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 500 }}>
            <thead>
              <tr>
                <th style={{
                  padding: '10px 12px', textAlign: 'left',
                  fontSize: 11, fontFamily: F.body, fontWeight: 600, color: C.muted,
                  borderBottom: `1px solid ${C.cardBorder}`,
                }}>Role</th>
                {ACCESS_MATRIX.permissions.map(p => (
                  <th key={p} style={{
                    padding: '10px 12px', textAlign: 'center',
                    fontSize: 11, fontFamily: F.body, fontWeight: 600, color: C.muted,
                    borderBottom: `1px solid ${C.cardBorder}`,
                  }}>{p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ACCESS_MATRIX.roles.map((role, ri) => (
                <tr key={role}>
                  <td style={{
                    padding: '10px 12px', fontFamily: F.body, fontSize: 12,
                    fontWeight: 500, color: C.bodyText,
                    borderBottom: `1px solid ${C.cardBorder}20`,
                  }}>{role}</td>
                  {ACCESS_MATRIX.matrix[ri].map((allowed, ci) => (
                    <td key={ci} style={{
                      padding: '10px 12px', textAlign: 'center', fontSize: 14,
                      borderBottom: `1px solid ${C.cardBorder}20`,
                    }}>
                      {allowed ? '✅' : '❌'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ═══ CLOUDTRAIL AUDIT LOG ═══ */}
      <Card className="anim-up-3">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
          <SectionTitle>CloudTrail Audit Log</SectionTitle>
          <div style={{ display: 'flex', gap: 4 }}>
            {FILTER_TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setAuditFilter(tab)}
                aria-label={`Filter ${tab}`}
                style={{
                  padding: '4px 12px', borderRadius: 10, border: 'none', cursor: 'pointer',
                  fontSize: 11, fontFamily: F.body, fontWeight: 600,
                  background: auditFilter === tab ? C.primary : 'transparent',
                  color: auditFilter === tab ? '#fff' : C.muted,
                }}
              >{tab}</button>
            ))}
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 580 }}>
            <thead>
              <tr>
                {['Timestamp', 'User', 'Action', 'Resource', 'Status'].map(h => (
                  <th key={h} style={{
                    padding: '8px 12px', textAlign: 'left',
                    fontSize: 11, fontFamily: F.body, fontWeight: 600, color: C.muted,
                    borderBottom: `1px solid ${C.cardBorder}`,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredLog.map((entry, i) => (
                <tr key={i} style={{
                  background: entry.status === 'Failed' ? `${C.danger}08` : 'transparent',
                  borderLeft: entry.status === 'Failed' ? `3px solid ${C.danger}` : '3px solid transparent',
                }}>
                  <td style={{ padding: '8px 12px', fontFamily: F.mono, fontSize: 11, color: C.muted }}>{entry.time}</td>
                  <td style={{ padding: '8px 12px', fontFamily: F.body, fontSize: 12, fontWeight: 600, color: C.primary }}>{entry.user}</td>
                  <td style={{ padding: '8px 12px', fontFamily: F.mono, fontSize: 11, color: C.bodyText }}>{entry.action}</td>
                  <td style={{ padding: '8px 12px', fontFamily: F.body, fontSize: 11, color: C.muted }}>{entry.resource}</td>
                  <td style={{ padding: '8px 12px' }}>
                    <span style={{
                      padding: '2px 10px', borderRadius: 6, fontSize: 10, fontWeight: 600,
                      fontFamily: F.body,
                      background: `${statusColor(entry.status)}15`,
                      color: statusColor(entry.status),
                    }}>{entry.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
