import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const PhoneLoginModal: React.FC = () => {
  const {
    showLoginModal,
    setShowLoginModal,
    setUser,
    logAuditAction
  } = useApp();

  const [phone, setPhone] = useState('5553829012');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [otp, setOtp] = useState(['5', '9', '2', '0', '1', '8']);
  const [timerSeconds, setTimerSeconds] = useState(59);
  const [isVerifying, setIsVerifying] = useState(false);

  if (!showLoginModal) return null;

  const handlePhoneFormat = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
  };

  const formatPhoneNumber = (val: string) => {
    if (!val) return '';
    if (val.length < 4) return val;
    if (val.length < 7) return `(${val.slice(0, 3)}) ${val.slice(3)}`;
    return `(${val.slice(0, 3)}) ${val.slice(3, 6)}-${val.slice(6, 10)}`;
  };

  const handleSendOtp = () => {
    if (phone.length < 7) return;
    setStep('otp');
    setTimerSeconds(59);
    logAuditAction(
      'MFA_CHALLENGE_DISPATCHED',
      'SECURITY',
      'info',
      `SMS verification challenge code dispatched to +1 ${formatPhoneNumber(phone)}`
    );
  };

  const handleOtpChange = (index: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = clean;
    setOtp(newOtp);

    // Auto focus next input
    if (clean && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerifyOtp = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setUser((prev) => ({
        ...prev,
        phone: `+1 ${formatPhoneNumber(phone)}`,
        mfaEnabled: true
      }));
      logAuditAction(
        'MFA_VERIFICATION_SUCCESS',
        'AUTH',
        'info',
        `User successfully verified 2FA / OTP token for +1 ${formatPhoneNumber(phone)}`
      );
      setShowLoginModal(false);
      setStep('phone');
    }, 900);
  };

  const handleOAuthLogin = (provider: string) => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      logAuditAction(
        'OAUTH2_FEDERATED_LOGIN',
        'AUTH',
        'info',
        `Authenticated via OAuth2 OpenID Connect (${provider}) protocol.`
      );
      setShowLoginModal(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={() => setShowLoginModal(false)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md bg-[#151e16] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 overflow-hidden">
        {/* Close Button */}
        <button
          onClick={() => setShowLoginModal(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[#bacbb9] hover:text-white"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>

        {step === 'phone' ? (
          <div>
            <div className="mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#39ff88]/10 flex items-center justify-center border border-[#39ff88]/30 mb-4">
                <span className="material-symbols-outlined text-[#39ff88] text-[24px]">
                  smartphone
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#dbe5d8] tracking-tight">
                Enter your phone number
              </h2>
              <p className="text-sm text-[#bacbb9]/80 mt-1">
                We'll send you a secure multi-factor authentication code to sign in.
              </p>
            </div>

            {/* Mobile number input container */}
            <div className="glass-panel rounded-2xl p-4 mb-6">
              <label className="block text-[10px] uppercase font-bold tracking-widest text-[#bacbb9] mb-2">
                Mobile Number
              </label>
              <div className="flex items-center gap-2">
                {/* Country Code Pill */}
                <div className="glass-input rounded-xl h-12 px-3 flex items-center gap-1.5 shrink-0">
                  <span className="text-lg">🇺🇸</span>
                  <span className="text-sm font-semibold text-[#dbe5d8]">+1</span>
                </div>

                {/* Formatted Number Input */}
                <div className="glass-input rounded-xl h-12 flex-1 flex items-center px-4">
                  <input
                    type="tel"
                    value={formatPhoneNumber(phone)}
                    onChange={(e) => handlePhoneFormat(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="w-full bg-transparent border-none outline-none text-base text-[#dbe5d8] placeholder:text-white/30 font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Continue Button */}
            <button
              onClick={handleSendOtp}
              disabled={phone.length < 10}
              className="w-full h-13 bg-[#39ff88] text-[#003918] font-bold text-base rounded-xl flex items-center justify-center gap-2 hover:bg-[#63ff95] active:scale-98 transition-all shadow-[0_0_20px_rgba(57,255,136,0.3)] disabled:opacity-50 disabled:pointer-events-none"
            >
              <span>Continue</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>

            {/* Social / OAuth2 divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] uppercase tracking-wider text-[#bacbb9]/60 font-semibold">
                Or Sign in with OAuth2
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* OAuth Provider Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => handleOAuthLogin('Google Workspace SSO')}
                className="h-11 glass-panel rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-[#dbe5d8] hover:bg-white/10 transition-colors"
              >
                <span className="font-bold text-[#39ff88]">G</span> Google SSO
              </button>
              <button
                onClick={() => handleOAuthLogin('Apple ID')}
                className="h-11 glass-panel rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-[#dbe5d8] hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">apple</span> Apple ID
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* OTP Verification Bottom Sheet / Container */}
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#00e3fd]/10 flex items-center justify-center border border-[#00e3fd]/30 mx-auto mb-3">
                <span className="material-symbols-outlined text-[#00e3fd] text-[24px]">
                  verified_user
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#dbe5d8] tracking-tight">
                Verify MFA Code
              </h2>
              <p className="text-xs text-[#bacbb9]/80 mt-1">
                Security code sent to <span className="text-[#39ff88] font-bold">+1 {formatPhoneNumber(phone)}</span>
              </p>
            </div>

            {/* 6 Digit Inputs */}
            <div className="flex justify-center gap-2 sm:gap-3 mb-6">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-input-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-11 h-13 sm:w-12 sm:h-14 glass-input rounded-xl text-center text-xl font-bold text-[#39ff88] focus:border-[#39ff88] outline-none"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              onClick={handleVerifyOtp}
              disabled={isVerifying || otp.join('').length < 6}
              className="w-full h-13 bg-[#39ff88] text-[#003918] font-bold text-base rounded-xl flex items-center justify-center gap-2 hover:bg-[#63ff95] active:scale-98 transition-all shadow-[0_0_20px_rgba(57,255,136,0.3)] disabled:opacity-50"
            >
              {isVerifying ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-[#003918] border-t-transparent animate-spin" />
                  <span>Verifying Token...</span>
                </div>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[20px]">lock_open</span>
                  <span>Verify & Login</span>
                </>
              )}
            </button>

            {/* Footer options */}
            <div className="flex justify-between items-center mt-6 text-xs">
              <button
                onClick={() => {
                  setTimerSeconds(59);
                  logAuditAction('MFA_RESENT', 'SECURITY', 'info', 'User requested OTP code resend.');
                }}
                className="text-[#bdf4ff] hover:text-white font-semibold uppercase tracking-wider"
              >
                Resend Code ({timerSeconds > 0 ? `0:${timerSeconds.toString().padStart(2, '0')}` : 'Now'})
              </button>
              <button
                onClick={() => setStep('phone')}
                className="text-[#bacbb9] hover:text-white font-semibold uppercase tracking-wider"
              >
                Change Number
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
