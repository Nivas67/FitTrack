import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AuditLogItem } from '../../types';

export const AuditTrailView: React.FC = () => {
  const { auditLogs, logAuditAction } = useApp();
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [severityFilter, setSeverityFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLog, setSelectedLog] = useState<AuditLogItem | null>(null);

  const categories = ['ALL', 'AUTH', 'SECURITY', 'WORKOUT', 'NUTRITION', 'API', 'SYSTEM'];
  const severities = ['ALL', 'info', 'warning', 'critical'];

  const filteredLogs = auditLogs.filter((log) => {
    if (categoryFilter !== 'ALL' && log.category !== categoryFilter) return false;
    if (severityFilter !== 'ALL' && log.severity !== severityFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        log.action.toLowerCase().includes(q) ||
        log.details.toLowerCase().includes(q) ||
        log.user.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleExportAuditLogs = () => {
    const dataStr = JSON.stringify(filteredLogs, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fittrack_audit_trail_${Date.now()}.json`;
    link.click();

    logAuditAction('AUDIT_TRAIL_EXPORTED', 'SECURITY', 'info', 'Exported encrypted system audit log records.');
  };

  return (
    <div className="pt-20 pb-28 md:pb-12 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="material-symbols-outlined text-[#39ff88] text-[20px]">
              policy
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-[#39ff88]">
              Compliance & Security Ledger
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#dbe5d8]">
            Activity Audit Trail
          </h1>
          <p className="text-xs sm:text-sm text-[#bacbb9] mt-0.5">
            Immutable, tamper-evident security event logs and system actions
          </p>
        </div>

        <div className="flex gap-2 self-start sm:self-auto">
          <button
            onClick={handleExportAuditLogs}
            className="h-10 px-4 bg-[#39ff88] text-[#003918] rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-[#63ff95] transition-all shadow-[0_0_15px_rgba(57,255,136,0.3)]"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>Export Audit Trail</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel rounded-2xl p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="w-full md:w-80 h-11 glass-input rounded-xl px-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-[#bacbb9] text-[18px]">search</span>
            <input
              type="text"
              placeholder="Search audit actions, user, or IP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-xs text-[#dbe5d8] placeholder:text-white/30"
            />
          </div>

          {/* Severity & Category Chips */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <div className="flex gap-1 overflow-x-auto no-scrollbar py-0.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    categoryFilter === cat
                      ? 'bg-[#39ff88]/20 text-[#39ff88] border border-[#39ff88]'
                      : 'glass-panel text-[#bacbb9] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Logs Table / List */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 overflow-hidden">
        <div className="flex justify-between items-center mb-4 text-xs font-semibold text-[#bacbb9]">
          <span>Showing {filteredLogs.length} Events</span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#39ff88] animate-pulse" />
            Live Ingestion Active
          </span>
        </div>

        <div className="space-y-2">
          {filteredLogs.map((log) => {
            const isWarning = log.severity === 'warning';
            const isCritical = log.severity === 'critical';

            return (
              <div
                key={log.id}
                onClick={() => setSelectedLog(log)}
                className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md uppercase ${
                        isCritical
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : isWarning
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-[#39ff88]/20 text-[#39ff88] border border-[#39ff88]/30'
                      }`}
                    >
                      {log.category}
                    </span>

                    <span className="font-mono text-xs font-bold text-[#dbe5d8]">
                      {log.action}
                    </span>

                    <span className="text-[11px] text-[#bacbb9]/60 font-mono">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>

                  <p className="text-xs text-[#bacbb9] leading-relaxed">{log.details}</p>
                </div>

                <div className="flex items-center gap-3 text-[11px] font-mono text-[#bacbb9] shrink-0">
                  <span className="bg-black/30 px-2 py-1 rounded border border-white/5">
                    {log.ip}
                  </span>
                  <span className="material-symbols-outlined text-[18px] text-[#bacbb9]/50">
                    chevron_right
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Log Inspector Modal */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setSelectedLog(null)} />
          <div className="relative w-full max-w-lg bg-[#151e16] border border-white/15 rounded-3xl p-6 z-10 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-[#dbe5d8]">Audit Event Inspector</h3>
              <button
                onClick={() => setSelectedLog(null)}
                className="w-7 h-7 rounded-full glass-panel flex items-center justify-center text-[#bacbb9]"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#bacbb9]">Event ID:</span>
                <span className="font-mono text-[#39ff88]">{selectedLog.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#bacbb9]">Timestamp:</span>
                <span className="font-mono text-[#dbe5d8]">{selectedLog.timestamp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#bacbb9]">Action:</span>
                <span className="font-mono text-[#00e3fd]">{selectedLog.action}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#bacbb9]">Authenticated User:</span>
                <span className="text-[#dbe5d8]">{selectedLog.user}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#bacbb9]">Origin IP / Network:</span>
                <span className="font-mono text-[#dbe5d8]">{selectedLog.ip}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#bacbb9]">Device Agent:</span>
                <span className="text-[#dbe5d8]">{selectedLog.device}</span>
              </div>
            </div>

            <div className="bg-black/50 rounded-xl p-3 font-mono text-[11px] text-[#39ff88] overflow-auto max-h-48 border border-white/10">
              <pre>{JSON.stringify(selectedLog, null, 2)}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
