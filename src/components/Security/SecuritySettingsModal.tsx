import React from 'react';
import { useApp } from '../../context/AppContext';

export const SecuritySettingsModal: React.FC = () => {
  const { user, setUser, setShowLoginModal, logAuditAction, setCurrentScreen } = useApp();

  const handleToggleMfa = () => {
    const nextState = !user.mfaEnabled;
    setUser((prev) => ({ ...prev, mfaEnabled: nextState }));
    logAuditAction(
      nextState ? 'MFA_ENABLED' : 'MFA_DISABLED',
      'SECURITY',
      nextState ? 'info' : 'warning',
      `Two-Factor SMS / Biometric verification ${nextState ? 'enabled' : 'disabled'} by user.`
    );
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#39ff88]">
          Security & Privacy
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8] mt-0.5">
          OAuth2 & MFA Security Protocols
        </h1>
        <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
          Safeguard your biometric, telemetry, and workout data with enterprise multi-factor authentication.
        </p>
      </div>

      {/* MFA Security Status Card */}
      <div className="glass-panel rounded-3xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#39ff88]/15 border border-[#39ff88]/30 flex items-center justify-center text-[#39ff88]">
              <span className="material-symbols-outlined text-[26px]">verified_user</span>
            </div>
            <div>
              <h2 className="text-base font-bold text-[#dbe5d8]">Multi-Factor Authentication (MFA)</h2>
              <p className="text-xs text-[#bacbb9] mt-0.5">
                SMS One-Time Passcode and WebAuthn Biometric passkey challenge on sign-in.
              </p>
            </div>
          </div>

          <button
            onClick={handleToggleMfa}
            className={`h-11 px-5 rounded-xl font-bold text-xs transition-all ${
              user.mfaEnabled
                ? 'bg-[#39ff88] text-[#003918] shadow-[0_0_15px_rgba(57,255,136,0.3)]'
                : 'glass-panel text-[#ffb4ab] border-red-500/30'
            }`}
          >
            {user.mfaEnabled ? 'Enabled & Active' : 'Enable MFA'}
          </button>
        </div>

        {/* Verified Phone & SSO Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
            <span className="text-xs text-[#bacbb9] block uppercase tracking-wider font-semibold">
              Verified MFA Mobile
            </span>
            <p className="text-base font-mono font-bold text-[#39ff88]">{user.phone}</p>
            <button
              onClick={() => setShowLoginModal(true)}
              className="text-xs text-[#00e3fd] hover:underline font-semibold"
            >
              Update Phone Number →
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
            <span className="text-xs text-[#bacbb9] block uppercase tracking-wider font-semibold">
              OAuth2 SSO Provider
            </span>
            <p className="text-base font-bold text-[#dbe5d8]">Google OpenID Connect</p>
            <span className="text-xs text-[#39ff88] font-mono block">Token ID: JWT-ES256-VALID</span>
          </div>
        </div>
      </div>

      {/* Connected Devices & Active Sessions */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#dbe5d8]">Active Authenticated Sessions</h2>

        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#39ff88]">
                <span className="material-symbols-outlined text-[20px]">laptop_mac</span>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#dbe5d8]">MacBook Pro (Chrome OS)</h4>
                <p className="text-xs text-[#bacbb9]">This Session • IP: 198.51.100.42</p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#39ff88] uppercase tracking-wider">Current</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#dbe5d8]">
                <span className="material-symbols-outlined text-[20px]">smartphone</span>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#dbe5d8]">iPhone 15 Pro (FitTrack iOS)</h4>
                <p className="text-xs text-[#bacbb9]">Active 12m ago • Ble Direct Sync</p>
              </div>
            </div>
            <button
              onClick={() => logAuditAction('SESSION_REVOKED', 'AUTH', 'warning', 'Revoked remote iPhone session.')}
              className="text-xs text-[#ffb4ab] hover:underline font-semibold"
            >
              Revoke
            </button>
          </div>
        </div>
      </div>

      {/* Audit Shortcut */}
      <div className="flex justify-end">
        <button
          onClick={() => setCurrentScreen('audit_trail')}
          className="text-xs font-bold text-[#39ff88] hover:underline flex items-center gap-1"
        >
          <span>View Real-Time Security Audit Trail Logs</span>
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
