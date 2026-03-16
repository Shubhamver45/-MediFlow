import React, { useState } from 'react';
import { C, F } from '../data';
import { useData } from '../DataContext';
import { Card, SectionTitle, CountUp } from '../Components';

export default function Module05() {
  const { data } = useData();
  const { explorerKpis: EXPLORER_KPIS, schemaTree: SCHEMA_TREE, savedQueries: SAVED_QUERIES, queryResults: QUERY_RESULTS } = data;
  const [expandedDB, setExpandedDB] = useState({ 'mediflow-raw': true, 'mediflow-processed': false });
  const [expandedTable, setExpandedTable] = useState({});
  const [sql, setSql] = useState(SAVED_QUERIES[0].sql);
  const [running, setRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleRun = () => {
    setRunning(true);
    setShowResults(false);
    setTimeout(() => {
      setRunning(false);
      setShowResults(true);
    }, 1400);
  };

  const handleLoadQuery = (e) => {
    const q = SAVED_QUERIES.find(s => s.name === e.target.value);
    if (q) setSql(q.sql);
  };

  const toggleDB = (db) => setExpandedDB(prev => ({ ...prev, [db]: !prev[db] }));
  const toggleTable = (key) => setExpandedTable(prev => ({ ...prev, [key]: !prev[key] }));

  return (
    <div>
      {/* ═══ COMPACT KPI ROW ═══ */}
      <div className="mf-kpi-grid" style={{ marginBottom: 24 }}>
        {EXPLORER_KPIS.map((kpi, i) => (
          <Card key={kpi.label} className={`anim-up-${i + 1}`} style={{ padding: '14px 16px' }}>
            <div style={{ fontFamily: F.body, fontSize: 10, color: C.muted, fontWeight: 500 }}>{kpi.label}</div>
            <div style={{
              fontFamily: F.display, fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 700,
              color: kpi.color, marginTop: 4,
            }}>
              {typeof kpi.value === 'number' ? <CountUp end={kpi.value} /> : kpi.value}
            </div>
          </Card>
        ))}
      </div>

      {/* ═══ SCHEMA BROWSER + SQL EDITOR ═══ */}
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 16 }}>
        {/* Schema Browser */}
        <Card className="anim-up" style={{ alignSelf: 'start' }}>
          <SectionTitle>Schema Browser</SectionTitle>
          {Object.entries(SCHEMA_TREE).map(([db, tables]) => (
            <div key={db} style={{ marginBottom: 10 }}>
              <button
                onClick={() => toggleDB(db)}
                aria-label={`Toggle ${db}`}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6, width: '100%',
                  background: 'transparent', border: 'none', cursor: 'pointer',
                  fontFamily: F.body, fontSize: 12, fontWeight: 700, color: C.primary,
                  padding: '4px 0', textAlign: 'left',
                }}
              >
                <span style={{ fontSize: 10 }}>{expandedDB[db] ? '▾' : '▸'}</span>
                {db}
              </button>
              {expandedDB[db] && Object.entries(tables).map(([table, cols]) => {
                const tKey = `${db}.${table}`;
                return (
                  <div key={tKey} style={{ marginLeft: 14 }}>
                    <button
                      onClick={() => toggleTable(tKey)}
                      aria-label={`Toggle ${table}`}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 5, width: '100%',
                        background: 'transparent', border: 'none', cursor: 'pointer',
                        fontFamily: F.body, fontSize: 11, color: C.muted, fontWeight: 500,
                        padding: '3px 0', textAlign: 'left',
                      }}
                    >
                      <span style={{ fontSize: 9 }}>{expandedTable[tKey] ? '▾' : '▸'}</span>
                      {table}/
                    </button>
                    {expandedTable[tKey] && cols.map(col => (
                      <div key={col.name} style={{
                        marginLeft: 18, padding: '2px 0',
                        display: 'flex', alignItems: 'center', gap: 6,
                      }}>
                        <span style={{ fontFamily: F.mono, fontSize: 10, color: C.bodyText }}>{col.name}</span>
                        <span style={{
                          fontFamily: F.mono, fontSize: 9, color: C.muted,
                          background: `${C.primary}08`, padding: '1px 5px', borderRadius: 4,
                        }}>{col.type}</span>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </Card>

        {/* SQL Editor + Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card className="anim-up-1">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
              <SectionTitle>SQL Editor</SectionTitle>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <select
                  onChange={handleLoadQuery}
                  aria-label="Load saved query"
                  style={{
                    padding: '5px 10px', borderRadius: 10,
                    border: `1px solid ${C.cardBorder}`, background: C.cardBg,
                    fontFamily: F.body, fontSize: 11, color: C.primary, cursor: 'pointer',
                  }}
                >
                  {SAVED_QUERIES.map(q => (
                    <option key={q.name} value={q.name}>{q.name}</option>
                  ))}
                </select>
                <button
                  onClick={handleRun}
                  disabled={running}
                  aria-label="Run query"
                  style={{
                    padding: '6px 16px', borderRadius: 10, border: 'none',
                    background: C.primary, color: '#fff', cursor: running ? 'wait' : 'pointer',
                    fontFamily: F.body, fontSize: 12, fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: 6, opacity: running ? 0.7 : 1,
                  }}
                >
                  {running ? (
                    <>
                      <span style={{ display: 'inline-block', width: 12, height: 12, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                      Running...
                    </>
                  ) : (
                    <>▶ Run Query</>
                  )}
                </button>
              </div>
            </div>
            <textarea
              value={sql}
              onChange={e => setSql(e.target.value)}
              aria-label="SQL query editor"
              spellCheck={false}
              style={{
                width: '100%', height: 140, resize: 'vertical',
                background: C.sidebar, color: C.mint, border: `1.5px solid ${C.primary}`,
                borderRadius: 10, padding: 14,
                fontFamily: F.mono, fontSize: 12, lineHeight: 1.6,
                outline: 'none',
              }}
              onFocus={e => { e.currentTarget.style.borderColor = C.mint; }}
              onBlur={e => { e.currentTarget.style.borderColor = C.primary; }}
            />
          </Card>

          {/* Query Results */}
          {showResults && (
            <Card className="anim-up">
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginBottom: 12, flexWrap: 'wrap', gap: 8,
              }}>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontFamily: F.body, fontSize: 11, fontWeight: 600, color: C.bodyText }}>5 rows</span>
                  <span style={{ fontFamily: F.mono, fontSize: 11, color: C.mint }}>142 MB scanned</span>
                  <span style={{ fontFamily: F.mono, fontSize: 11, color: C.muted }}>2.3 sec</span>
                  <span style={{ fontFamily: F.mono, fontSize: 11, color: C.warning }}>$0.0007</span>
                </div>
                <button
                  aria-label="Export CSV"
                  style={{
                    padding: '5px 12px', borderRadius: 10, cursor: 'pointer',
                    border: `1px solid ${C.cardBorder}`, background: 'transparent',
                    fontSize: 11, fontFamily: F.body, fontWeight: 500, color: C.primary,
                  }}
                >Export CSV</button>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 450 }}>
                  <thead>
                    <tr>
                      {['department', 'avg_los', 'total_patients', 'readmissions'].map(h => (
                        <th key={h} style={{
                          padding: '8px 12px', textAlign: 'left',
                          fontSize: 11, fontFamily: F.body, fontWeight: 600, color: C.muted,
                          borderBottom: `1px solid ${C.cardBorder}`,
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {QUERY_RESULTS.map(r => (
                      <tr key={r.department}>
                        <td style={{ padding: '8px 12px', fontFamily: F.mono, fontSize: 12, color: C.primary, fontWeight: 600 }}>{r.department}</td>
                        <td style={{ padding: '8px 12px', fontFamily: F.body, fontSize: 12, color: C.bodyText }}>{r.avg_los}</td>
                        <td style={{ padding: '8px 12px', fontFamily: F.body, fontSize: 12, color: C.bodyText }}>{r.total_patients.toLocaleString()}</td>
                        <td style={{ padding: '8px 12px', fontFamily: F.body, fontSize: 12, color: C.bodyText }}>{r.readmissions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
