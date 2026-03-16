import React, { useMemo } from 'react';
import { C, F } from '../data';
import { APP_CONFIG } from '../config/app.config.js';
import { useData } from '../DataContext';
import { Card, CardDark, SectionTitle } from '../Components';

export default function Module03() {
  const { data } = useData();
  const { hotspotData: HOTSPOT_DATA } = data;
  /* Generate 58 heat blobs deterministically */
  const heatBlobs = useMemo(() => {
    const blobs = [];
    for (let i = 0; i < 58; i++) {
      const x = ((i * 17 + 23) % 88) + 6;
      const y = ((i * 31 + 11) % 82) + 9;
      const size = 14 + (i % 7) * 6;
      let color;
      if (i % 11 === 0) color = C.danger;
      else if (i % 4 === 0) color = C.warning;
      else color = C.primary;
      blobs.push({ x, y, size, color, opacity: 0.25 + (i % 5) * 0.07 });
    }
    return blobs;
  }, []);

  const maxCount = Math.max(...HOTSPOT_DATA.map(h => h.count));

  return (
    <div>
      {/* ═══ MAP + HOTSPOT RANKINGS ═══ */}
      <div className="mf-split" style={{ display: 'grid', gridTemplateColumns: '65% 35%', gap: 16, marginBottom: 24 }}>
        {/* Simulated Map */}
        <div className="anim-up">
          <Card noPad style={{ padding: 0 }}>
            <div style={{
              position: 'relative', background: C.sidebar, overflow: 'hidden',
              height: 'clamp(260px, 35vw, 400px)', borderRadius: '16px 16px 0 0',
            }}>
              {/* SVG Grid */}
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                {Array.from({ length: 20 }, (_, i) => (
                  <React.Fragment key={i}>
                    <line x1={`${(i + 1) * 5}%`} y1="0" x2={`${(i + 1) * 5}%`} y2="100%" stroke={C.mint} strokeOpacity={0.06} strokeWidth={1} />
                    <line x1="0" y1={`${(i + 1) * 5}%`} x2="100%" y2={`${(i + 1) * 5}%`} stroke={C.mint} strokeOpacity={0.06} strokeWidth={1} />
                  </React.Fragment>
                ))}
              </svg>

              {/* Heat blobs */}
              {heatBlobs.map((b, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  left: `${b.x}%`, top: `${b.y}%`,
                  width: b.size, height: b.size,
                  borderRadius: '50%',
                  background: b.color,
                  opacity: b.opacity,
                  filter: `blur(${b.size * 0.5}px)`,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none',
                }} />
              ))}

              {/* Hospital marker */}
              <div style={{
                position: 'absolute', top: 16, left: 16,
                background: 'rgba(0,47,52,0.85)', border: `1px solid ${C.mint}44`,
                borderRadius: 10, padding: '8px 14px',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <span style={{ fontSize: 16 }}>📍</span>
                <span style={{ fontFamily: F.body, fontSize: 11, color: C.mint, fontWeight: 600 }}>
                  {APP_CONFIG.hospitalName}
                </span>
              </div>

              {/* Legend */}
              <div style={{
                position: 'absolute', bottom: 14, left: 16, right: 16,
                display: 'flex', gap: 16, flexWrap: 'wrap',
              }}>
                {[
                  { label: 'Low', color: C.primary },
                  { label: 'Medium', color: C.warning },
                  { label: 'High', color: C.danger },
                  { label: 'Outbreak', color: C.danger },
                ].map(l => (
                  <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{
                      width: 8, height: 8, borderRadius: '50%', background: l.color,
                      boxShadow: `0 0 6px ${l.color}88`, display: 'inline-block',
                    }} />
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontFamily: F.body }}>
                      {l.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats strip */}
            <div style={{
              display: 'flex', justifyContent: 'space-around', padding: '14px 16px',
              borderTop: `1px solid ${C.cardBorder}`, flexWrap: 'wrap', gap: 8,
            }}>
              {[
                { label: 'ZIP Codes', value: '47' },
                { label: 'Avg Distance', value: '12.4 km' },
                { label: 'Peak Zone', value: '10023' },
              ].map((s, i) => (
                <div key={s.label} style={{
                  textAlign: 'center',
                  borderLeft: i > 0 ? `1px solid ${C.cardBorder}` : 'none',
                  paddingLeft: i > 0 ? 20 : 0,
                }}>
                  <div style={{ fontFamily: F.body, fontSize: 10, color: C.muted, marginBottom: 2 }}>{s.label}</div>
                  <div style={{ fontFamily: F.display, fontSize: 17, fontWeight: 700, color: C.primary }}>{s.value}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Hotspot Rankings + Outbreak Alert */}
        <div className="anim-up-1" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {HOTSPOT_DATA.map(h => {
            const changeColor = h.change > 15 ? C.danger : h.change > 0 ? C.warning : C.primary;
            return (
              <Card
                key={h.zip}
                style={{
                  border: h.alert ? `1.5px solid ${C.danger}44` : `1px solid ${C.cardBorder}`,
                  animation: h.alert ? 'borderPulse 2.5s ease infinite' : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontFamily: F.display, fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 800, color: C.primary }}>
                      {h.zip}
                    </div>
                    <div style={{ fontFamily: F.body, fontSize: 11, color: C.muted, marginTop: 2 }}>
                      {h.disease} · {h.count} patients
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {h.alert && (
                      <span style={{
                        background: `${C.danger}15`, color: C.danger, padding: '2px 8px',
                        borderRadius: 6, fontSize: 9, fontWeight: 700, fontFamily: F.body,
                      }}>ALERT</span>
                    )}
                    <span style={{
                      fontFamily: F.mono, fontSize: 12, fontWeight: 600, color: changeColor,
                    }}>
                      {h.change > 0 ? '+' : ''}{h.change}%
                    </span>
                  </div>
                </div>
                <div style={{
                  height: 5, background: `${C.primary}15`, borderRadius: 3,
                  marginTop: 10, overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${(h.count / maxCount) * 100}%`, height: '100%',
                    background: `linear-gradient(90deg, ${C.mint}, ${C.primary})`,
                    borderRadius: 3,
                  }} />
                </div>
              </Card>
            );
          })}

          {/* Outbreak Alert Box */}
          <div style={{
            background: `${C.danger}0D`,
            border: `1px solid ${C.danger}44`,
            borderRadius: 12, padding: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%', background: C.danger,
                animation: 'pulse 2s ease infinite', display: 'inline-block',
              }} />
              <span style={{ fontFamily: F.body, fontSize: 12, fontWeight: 700, color: C.danger }}>
                OUTBREAK ALERT
              </span>
            </div>
            <p style={{ fontFamily: F.body, fontSize: 12, color: C.bodyText, lineHeight: 1.5 }}>
              ZIP 10023: Cardiac admissions +34% week-over-week.
              Recommend immediate community health intervention.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
