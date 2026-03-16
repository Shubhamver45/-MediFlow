import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import { C, F } from './data';
import { Card, SectionTitle } from './Components';

/* ═══════════════════════════════════════════════
   MediFlow Cloud — Profile Settings Page
   Full profile management with editable fields
   ═══════════════════════════════════════════════ */

const INPUT_STYLE = {
  width: '100%', padding: '10px 14px', borderRadius: 10,
  border: `1.5px solid ${C.cardBorder}`, fontFamily: F.body,
  fontSize: 13, color: C.bodyText, outline: 'none', background: C.pageBg,
  transition: 'border-color 0.2s',
};

export default function ProfileSettings() {
  const { user, updateProfile, changePassword, logout } = useAuth();
  const { addToast } = useToast();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    department: user?.department || '',
    role: user?.role || '',
  });
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  /* Password change */
  const [showPwSection, setShowPwSection] = useState(false);
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [pwError, setPwError] = useState('');

  if (!user) return null;

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      addToast('Name cannot be empty.', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      addToast('Please enter a valid email.', 'error');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      updateProfile({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        department: form.department.trim(),
        role: form.role.trim(),
      });
      setSaving(false);
      setEditing(false);
      addToast('Profile updated successfully.', 'success');
    }, 600);
  };

  const handleCancel = () => {
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      department: user.department,
      role: user.role,
    });
    setEditing(false);
  };

  const handlePasswordChange = () => {
    setPwError('');
    if (!pwForm.current) { setPwError('Enter your current password.'); return; }
    if (pwForm.newPw.length < 8) { setPwError('New password must be at least 8 characters.'); return; }
    if (pwForm.newPw !== pwForm.confirm) { setPwError('Passwords do not match.'); return; }
    const err = changePassword(pwForm.current, pwForm.newPw);
    if (err) { setPwError(err); return; }
    setPwForm({ current: '', newPw: '', confirm: '' });
    setShowPwSection(false);
    addToast('Password changed successfully.', 'success');
  };

  const handleLogout = () => {
    addToast('Signed out successfully.', 'info');
    setTimeout(() => logout(), 400);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      {/* ═══ PROFILE HEADER ═══ */}
      <Card className="anim-up" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          {/* Avatar */}
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: `linear-gradient(135deg, ${C.primary}, ${C.mint})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 24, fontWeight: 700, fontFamily: F.display,
            flexShrink: 0,
            boxShadow: `0 6px 20px ${C.primary}33`,
          }}>
            {user.initials}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.display, fontSize: 'clamp(18px, 2.5vw, 24px)', fontWeight: 800, color: C.primary }}>
              {user.name}
            </div>
            <div style={{ fontFamily: F.body, fontSize: 13, color: C.muted, marginTop: 2 }}>
              {user.role} · {user.department}
            </div>
            <div style={{ fontFamily: F.mono, fontSize: 11, color: C.muted, marginTop: 4 }}>
              {user.email}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                aria-label="Edit profile"
                style={{
                  padding: '8px 20px', borderRadius: 10, border: 'none',
                  background: C.primary, color: '#fff', cursor: 'pointer',
                  fontFamily: F.body, fontSize: 12, fontWeight: 600,
                }}
              >Edit Profile</button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  aria-label="Save profile"
                  style={{
                    padding: '8px 20px', borderRadius: 10, border: 'none',
                    background: C.mint, color: C.sidebar, cursor: saving ? 'wait' : 'pointer',
                    fontFamily: F.body, fontSize: 12, fontWeight: 600,
                    display: 'flex', alignItems: 'center', gap: 6,
                  }}
                >
                  {saving && <span style={{ width: 12, height: 12, border: '2px solid rgba(0,47,52,0.3)', borderTopColor: C.sidebar, borderRadius: '50%', display: 'inline-block', animation: 'spin 0.7s linear infinite' }} />}
                  {saving ? 'Saving…' : 'Save Changes'}
                </button>
                <button
                  onClick={handleCancel}
                  aria-label="Cancel editing"
                  style={{
                    padding: '8px 16px', borderRadius: 10,
                    border: `1px solid ${C.cardBorder}`, background: 'transparent',
                    color: C.muted, cursor: 'pointer',
                    fontFamily: F.body, fontSize: 12, fontWeight: 500,
                  }}
                >Cancel</button>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* ═══ PROFILE DETAILS ═══ */}
      <Card className="anim-up-1" style={{ marginBottom: 24 }}>
        <SectionTitle>Personal Information</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }} className="mf-grid-2">
          {[
            { label: 'Full Name', field: 'name', type: 'text' },
            { label: 'Email Address', field: 'email', type: 'email' },
            { label: 'Phone Number', field: 'phone', type: 'tel' },
            { label: 'Department', field: 'department', type: 'text' },
          ].map(f => (
            <div key={f.field}>
              <label style={{ display: 'block', fontFamily: F.body, fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                {f.label}
              </label>
              {editing ? (
                <input
                  type={f.type}
                  value={form[f.field]}
                  onChange={e => handleChange(f.field, e.target.value)}
                  aria-label={f.label}
                  style={INPUT_STYLE}
                  onFocus={e => { e.currentTarget.style.borderColor = C.mint; }}
                  onBlur={e => { e.currentTarget.style.borderColor = C.cardBorder; }}
                />
              ) : (
                <div style={{
                  padding: '10px 14px', borderRadius: 10,
                  background: `${C.primary}05`, border: `1px solid ${C.cardBorder}`,
                  fontFamily: f.field === 'email' ? F.mono : F.body,
                  fontSize: 13, color: C.bodyText,
                }}>
                  {user[f.field] || '—'}
                </div>
              )}
            </div>
          ))}

          {/* Role — always read-only */}
          <div>
            <label style={{ display: 'block', fontFamily: F.body, fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Role
            </label>
            <div style={{
              padding: '10px 14px', borderRadius: 10,
              background: `${C.primary}05`, border: `1px solid ${C.cardBorder}`,
              fontFamily: F.body, fontSize: 13, color: C.bodyText,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              {user.role}
              <span style={{
                padding: '2px 8px', borderRadius: 6, fontSize: 9, fontWeight: 600,
                background: `${C.mint}15`, color: C.mint, fontFamily: F.body,
              }}>Assigned</span>
            </div>
          </div>

          {/* Last Login */}
          <div>
            <label style={{ display: 'block', fontFamily: F.body, fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
              Last Login
            </label>
            <div style={{
              padding: '10px 14px', borderRadius: 10,
              background: `${C.primary}05`, border: `1px solid ${C.cardBorder}`,
              fontFamily: F.mono, fontSize: 12, color: C.muted,
            }}>
              {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'First session'}
            </div>
          </div>
        </div>
      </Card>

      {/* ═══ PASSWORD CHANGE ═══ */}
      <Card className="anim-up-2" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: showPwSection ? 16 : 0 }}>
          <SectionTitle>Security</SectionTitle>
          <button
            onClick={() => { setShowPwSection(p => !p); setPwError(''); setPwForm({ current: '', newPw: '', confirm: '' }); }}
            aria-label="Toggle change password"
            style={{
              padding: '6px 16px', borderRadius: 10, cursor: 'pointer',
              border: `1px solid ${C.cardBorder}`, background: 'transparent',
              fontFamily: F.body, fontSize: 12, fontWeight: 500, color: C.primary,
            }}
          >{showPwSection ? 'Cancel' : 'Change Password'}</button>
        </div>
        {showPwSection && (
          <div style={{ display: 'grid', gap: 14, maxWidth: 400 }}>
            {[
              { label: 'Current Password', field: 'current' },
              { label: 'New Password', field: 'newPw' },
              { label: 'Confirm New Password', field: 'confirm' },
            ].map(f => (
              <div key={f.field}>
                <label style={{ display: 'block', fontFamily: F.body, fontSize: 11, fontWeight: 600, color: C.muted, marginBottom: 6 }}>
                  {f.label}
                </label>
                <input
                  type="password"
                  value={pwForm[f.field]}
                  onChange={e => setPwForm(prev => ({ ...prev, [f.field]: e.target.value }))}
                  aria-label={f.label}
                  autoComplete="new-password"
                  style={INPUT_STYLE}
                  onFocus={e => { e.currentTarget.style.borderColor = C.mint; }}
                  onBlur={e => { e.currentTarget.style.borderColor = C.cardBorder; }}
                />
              </div>
            ))}
            {pwError && (
              <div style={{ fontFamily: F.body, fontSize: 12, color: C.danger }}>
                ⚠ {pwError}
              </div>
            )}
            <button
              onClick={handlePasswordChange}
              aria-label="Update password"
              style={{
                padding: '10px 24px', borderRadius: 10, border: 'none',
                background: C.primary, color: '#fff', cursor: 'pointer',
                fontFamily: F.body, fontSize: 13, fontWeight: 600, alignSelf: 'start',
              }}
            >Update Password</button>
          </div>
        )}
      </Card>

      {/* ═══ SESSION & LOGOUT ═══ */}
      <Card className="anim-up-3">
        <SectionTitle>Session</SectionTitle>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%', background: C.mint,
                animation: 'pulse 2s ease infinite', display: 'inline-block',
              }} />
              <span style={{ fontFamily: F.body, fontSize: 13, color: C.bodyText, fontWeight: 500 }}>
                Active Session
              </span>
            </div>
            <div style={{ fontFamily: F.body, fontSize: 11, color: C.muted, marginTop: 4 }}>
              Signed in as <span style={{ fontFamily: F.mono, color: C.primary }}>{user.email}</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            aria-label="Sign out"
            style={{
              padding: '10px 24px', borderRadius: 10, border: 'none',
              background: `${C.danger}12`, color: C.danger, cursor: 'pointer',
              fontFamily: F.body, fontSize: 13, fontWeight: 600,
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = `${C.danger}22`; }}
            onMouseLeave={e => { e.currentTarget.style.background = `${C.danger}12`; }}
          >Sign Out</button>
        </div>
      </Card>
    </div>
  );
}
