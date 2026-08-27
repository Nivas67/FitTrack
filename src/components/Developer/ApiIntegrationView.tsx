import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const ApiIntegrationView: React.FC = () => {
  const {
    apiKeys,
    generateApiKey,
    revokeApiKey,
    oauthClients,
    createOAuthClient,
    logAuditAction
  } = useApp();

  const [activeTab, setActiveTab] = useState<'keys' | 'oauth' | 'tester'>('keys');

  // New Key Modal
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([
    'read:workouts',
    'read:telemetry'
  ]);

  // New OAuth Client Modal
  const [showOAuthModal, setShowOAuthModal] = useState(false);
  const [clientName, setClientName] = useState('');
  const [redirectUri, setRedirectUri] = useState('https://myapp.com/oauth/callback');

  // API Tester State
  const [endpoint, setEndpoint] = useState('/api/v1/analytics/realtime');
  const [httpMethod, setHttpMethod] = useState<'GET' | 'POST'>('GET');
  const [requestBody, setRequestBody] = useState('{\n  "live": true\n}');
  const [responsePayload, setResponsePayload] = useState<string | null>(null);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseTimeMs, setResponseTimeMs] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  const availableScopes = [
    'read:workouts',
    'write:workouts',
    'read:telemetry',
    'write:telemetry',
    'read:nutrition',
    'write:nutrition',
    'read:recovery',
    'read:audit'
  ];

  const handleGenerateKeySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    generateApiKey(newKeyName.trim(), selectedScopes);
    setNewKeyName('');
    setShowKeyModal(false);
  };

  const handleCreateOAuthClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !redirectUri.trim()) return;
    createOAuthClient(clientName.trim(), redirectUri.trim(), selectedScopes);
    setClientName('');
    setShowOAuthModal(false);
  };

  const handleCopyKey = (keyId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeyId(keyId);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const handleExecuteApiCall = async () => {
    setIsLoading(true);
    const start = performance.now();
    try {
      const res = await fetch(endpoint, {
        method: httpMethod,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKeys[0]?.secretMasked || 'demo-token'}`
        },
        body: httpMethod === 'POST' ? requestBody : undefined
      });

      const end = performance.now();
      const data = await res.json();
      setResponseStatus(res.status);
      setResponseTimeMs(Math.round(end - start));
      setResponsePayload(JSON.stringify(data, null, 2));

      logAuditAction(
        'API_PLAYGROUND_CALL',
        'API',
        'info',
        `Executed ${httpMethod} ${endpoint} (HTTP ${res.status} in ${Math.round(end - start)}ms)`
      );
    } catch (err: any) {
      setResponseStatus(500);
      setResponsePayload(JSON.stringify({ error: err.message || 'Request Failed' }, null, 2));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#39ff88]">
            Developer & OAuth2 Hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8] mt-0.5">
            Custom API Integration
          </h1>
          <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
            Secure RESTful endpoints, OAuth2 protocols, and programmatic data access
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-1.5 p-1 glass-panel rounded-2xl self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('keys')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'keys'
                ? 'bg-[#39ff88] text-[#003918] shadow-[0_0_12px_rgba(57,255,136,0.3)]'
                : 'text-[#bacbb9] hover:text-white'
            }`}
          >
            API Keys
          </button>
          <button
            onClick={() => setActiveTab('oauth')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'oauth'
                ? 'bg-[#39ff88] text-[#003918] shadow-[0_0_12px_rgba(57,255,136,0.3)]'
                : 'text-[#bacbb9] hover:text-white'
            }`}
          >
            OAuth2 Clients
          </button>
          <button
            onClick={() => setActiveTab('tester')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'tester'
                ? 'bg-[#39ff88] text-[#003918] shadow-[0_0_12px_rgba(57,255,136,0.3)]'
                : 'text-[#bacbb9] hover:text-white'
            }`}
          >
            API Playground
          </button>
        </div>
      </div>

      {/* Tab 1: API Keys */}
      {activeTab === 'keys' && (
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-[#dbe5d8]">Active API Secret Keys</h2>
                <p className="text-xs text-[#bacbb9]">
                  Keys grant programmatic access to your biometrics and workout telemetry.
                </p>
              </div>

              <button
                onClick={() => setShowKeyModal(true)}
                className="h-10 px-4 bg-[#39ff88] text-[#003918] rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-[#63ff95] transition-all shadow-[0_0_15px_rgba(57,255,136,0.3)]"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                <span>Create Secret Key</span>
              </button>
            </div>

            <div className="space-y-3">
              {apiKeys.map((key) => {
                const isRevoked = key.status === 'revoked';
                return (
                  <div
                    key={key.id}
                    className={`glass-panel rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                      isRevoked ? 'opacity-50' : 'hover:bg-white/10'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#dbe5d8]">{key.name}</span>
                        <span
                          className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                            isRevoked
                              ? 'bg-red-500/20 text-red-400'
                              : 'bg-[#39ff88]/20 text-[#39ff88]'
                          }`}
                        >
                          {key.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-xs text-[#bacbb9]">
                        <span className="bg-black/30 px-2 py-1 rounded-md text-[#39ff88]">
                          {key.prefix}
                        </span>
                        <span>Created {key.createdAt}</span>
                        <span className="hidden sm:inline-block">• Last used: {key.lastUsedAt}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {key.scopes.map((s) => (
                          <span
                            key={s}
                            className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-md text-[#bacbb9]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end md:self-center">
                      {!isRevoked && (
                        <>
                          <button
                            onClick={() => handleCopyKey(key.id, key.secretMasked)}
                            className="h-9 px-3 glass-panel rounded-xl text-xs font-semibold text-[#dbe5d8] hover:bg-white/10 flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-[16px]">
                              {copiedKeyId === key.id ? 'check' : 'content_copy'}
                            </span>
                            <span>{copiedKeyId === key.id ? 'Copied' : 'Copy Key'}</span>
                          </button>

                          <button
                            onClick={() => revokeApiKey(key.id)}
                            className="h-9 px-3 glass-panel rounded-xl text-xs font-semibold text-[#ffb4ab] hover:bg-red-950/40"
                          >
                            Revoke
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: OAuth2 Clients */}
      {activeTab === 'oauth' && (
        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div>
                <h2 className="text-lg font-bold text-[#dbe5d8]">OAuth 2.0 Client Applications</h2>
                <p className="text-xs text-[#bacbb9]">
                  Manage third-party integrations with PKCE authorization code flow.
                </p>
              </div>

              <button
                onClick={() => setShowOAuthModal(true)}
                className="h-10 px-4 bg-[#39ff88] text-[#003918] rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-[#63ff95] transition-all shadow-[0_0_15px_rgba(57,255,136,0.3)]"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                <span>Register OAuth Client</span>
              </button>
            </div>

            <div className="space-y-3">
              {oauthClients.map((client) => (
                <div key={client.clientId} className="glass-panel rounded-2xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-base font-bold text-[#dbe5d8]">{client.clientName}</h3>
                      <p className="text-xs font-mono text-[#00e3fd] mt-0.5">
                        Client ID: {client.clientId}
                      </p>
                    </div>
                    <span className="text-xs text-[#39ff88] font-semibold">Active</span>
                  </div>

                  <div className="text-xs text-[#bacbb9] space-y-1">
                    <p>
                      <strong>Redirect URI:</strong> {client.redirectUris.join(', ')}
                    </p>
                    <p>
                      <strong>Grants:</strong> {client.grantTypes.join(', ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {client.scopes.map((s) => (
                      <span
                        key={s}
                        className="text-[10px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-md text-[#bacbb9]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: API Playground & Tester */}
      {activeTab === 'tester' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Request Config */}
          <div className="col-span-1 lg:col-span-6 glass-panel rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#dbe5d8]">Request Sandbox</h2>

            <div className="flex gap-2">
              <select
                value={httpMethod}
                onChange={(e) => setHttpMethod(e.target.value as any)}
                className="w-24 h-11 glass-input rounded-xl px-3 text-xs font-bold text-[#39ff88] outline-none"
              >
                <option value="GET" className="bg-[#151e16]">GET</option>
                <option value="POST" className="bg-[#151e16]">POST</option>
              </select>

              <select
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                className="flex-1 h-11 glass-input rounded-xl px-3 text-xs text-[#dbe5d8] outline-none font-mono"
              >
                <option value="/api/v1/analytics/realtime" className="bg-[#151e16]">
                  /api/v1/analytics/realtime
                </option>
                <option value="/api/v1/telemetry" className="bg-[#151e16]">
                  /api/v1/telemetry
                </option>
                <option value="/api/v1/audit/logs" className="bg-[#151e16]">
                  /api/v1/audit/logs
                </option>
                <option value="/api/v1/workouts" className="bg-[#151e16]">
                  /api/v1/workouts
                </option>
              </select>
            </div>

            {httpMethod === 'POST' && (
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                  Request JSON Body
                </label>
                <textarea
                  rows={5}
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  className="w-full glass-input rounded-xl p-3 font-mono text-xs text-[#39ff88] outline-none"
                />
              </div>
            )}

            <button
              onClick={handleExecuteApiCall}
              disabled={isLoading}
              className="w-full h-12 bg-[#39ff88] text-[#003918] font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-[#63ff95] active:scale-98 transition-all shadow-[0_0_15px_rgba(57,255,136,0.3)] disabled:opacity-50"
            >
              {isLoading ? (
                <span>Executing HTTP Call...</span>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">play_arrow</span>
                  <span>Execute Endpoint Test</span>
                </>
              )}
            </button>
          </div>

          {/* Response Payload */}
          <div className="col-span-1 lg:col-span-6 glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-[#dbe5d8]">Response Console</h2>
              {responseStatus && (
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-[#39ff88] font-bold">HTTP {responseStatus}</span>
                  <span className="text-[#bacbb9]">({responseTimeMs}ms)</span>
                </div>
              )}
            </div>

            <div className="flex-1 bg-black/50 rounded-2xl p-4 font-mono text-xs overflow-auto max-h-80 border border-white/10 text-[#39ff88]">
              {responsePayload ? (
                <pre>{responsePayload}</pre>
              ) : (
                <span className="text-[#bacbb9]/50">
                  Ready. Click "Execute Endpoint Test" to invoke the live API server.
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowKeyModal(false)} />
          <div className="relative w-full max-w-md bg-[#151e16] border border-white/15 rounded-3xl p-6 z-10">
            <h3 className="text-xl font-bold text-[#dbe5d8] mb-4">Create API Secret Key</h3>
            <form onSubmit={handleGenerateKeySubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                  Key Name / Client Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. Home Gym Telemetry Server"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  className="w-full h-11 glass-input rounded-xl px-4 text-sm text-[#dbe5d8] outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-2">
                  Assign Scopes
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                  {availableScopes.map((scope) => {
                    const isSelected = selectedScopes.includes(scope);
                    return (
                      <button
                        type="button"
                        key={scope}
                        onClick={() => {
                          setSelectedScopes((prev) =>
                            isSelected ? prev.filter((s) => s !== scope) : [...prev, scope]
                          );
                        }}
                        className={`p-2 rounded-lg text-xs font-mono text-left transition-colors ${
                          isSelected
                            ? 'bg-[#39ff88]/20 border border-[#39ff88] text-[#39ff88]'
                            : 'glass-panel text-[#bacbb9]'
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowKeyModal(false)}
                  className="w-1/2 h-11 glass-panel rounded-xl text-xs font-semibold text-[#bacbb9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 h-11 bg-[#39ff88] text-[#003918] rounded-xl text-xs font-bold shadow-[0_0_15px_rgba(57,255,136,0.3)]"
                >
                  Generate Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create OAuth Client Modal */}
      {showOAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowOAuthModal(false)} />
          <div className="relative w-full max-w-md bg-[#151e16] border border-white/15 rounded-3xl p-6 z-10">
            <h3 className="text-xl font-bold text-[#dbe5d8] mb-4">Register OAuth Client</h3>
            <form onSubmit={handleCreateOAuthClient} className="space-y-4">
              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                  Application Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. My Garmin Connect Bridge"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full h-11 glass-input rounded-xl px-4 text-sm text-[#dbe5d8] outline-none"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs uppercase font-bold tracking-widest text-[#bacbb9] mb-1.5">
                  Redirect URI (Callback)
                </label>
                <input
                  type="text"
                  value={redirectUri}
                  onChange={(e) => setRedirectUri(e.target.value)}
                  className="w-full h-11 glass-input rounded-xl px-4 text-sm text-[#dbe5d8] outline-none font-mono"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOAuthModal(false)}
                  className="w-1/2 h-11 glass-panel rounded-xl text-xs font-semibold text-[#bacbb9]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 h-11 bg-[#39ff88] text-[#003918] rounded-xl text-xs font-bold shadow-[0_0_15px_rgba(57,255,136,0.3)]"
                >
                  Register Client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
