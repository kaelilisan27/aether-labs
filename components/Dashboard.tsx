'use client';

import { useState } from 'react';
import { Activity, ShieldCheck, Cpu, Terminal, Users, Server, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'pipelines' | 'nodes' | 'security'>('overview');
  const [metricValue, setMetricValue] = useState(4820);
  const [chartRange, setChartRange] = useState<'24H' | '7D' | '30D'>('24H');
  const [activeBar, setActiveBar] = useState(9);

  const chartData: Record<'24H' | '7D' | '30D', { labels: string[]; values: number[]; unit: string }> = {
    '24H': {
      labels: ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22'],
      values: [32, 48, 40, 62, 55, 78, 68, 84, 72, 91, 80, 96],
      unit: 'req/s',
    },
    '7D': {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      values: [42, 68, 55, 80, 64, 92, 76],
      unit: 'k requests',
    },
    '30D': {
      labels: ['W1', 'W2', 'W3', 'W4'],
      values: [58, 72, 64, 88],
      unit: 'million tokens',
    },
  };

  const currentChart = chartData[chartRange];
  const safeActiveBar = Math.min(activeBar, currentChart.values.length - 1);

  return (
    <section id="dashboard" className="py-28 max-w-7xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-3">
            // INTERACTIVE DASHBOARD SHELL
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white">
            AETHER CONTROL.
          </h2>
        </div>
        <p className="text-muted max-w-md mt-4 md:mt-0 text-sm font-light">
          Real-time telemetry and cluster operations console for studio infrastructure and autonomous agent runs.
        </p>
      </div>

      <div className="glass-panel rounded-3xl border border-border overflow-hidden shadow-2xl">
        {/* Dashboard Header Bar */}
        <div className="bg-surface/80 border-b border-border p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-display font-bold text-white text-lg">AETHER_CONTROL // CLUSTER_01</span>
          </div>

          <div className="flex items-center gap-2 bg-background p-1 rounded-xl border border-border">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'overview' ? 'bg-accent-blue text-white' : 'text-muted hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('pipelines')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'pipelines' ? 'bg-accent-blue text-white' : 'text-muted hover:text-white'
              }`}
            >
              Pipelines
            </button>
            <button
              onClick={() => setActiveTab('nodes')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'nodes' ? 'bg-accent-blue text-white' : 'text-muted hover:text-white'
              }`}
            >
              Nodes
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'security' ? 'bg-accent-blue text-white' : 'text-muted hover:text-white'
              }`}
            >
              Security
            </button>
          </div>
        </div>

        {/* Dashboard Body */}
        <div className="p-6 md:p-8 space-y-8 bg-background/50">
          {activeTab === 'overview' && (
            <>
              {/* Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-panel p-6 rounded-2xl border border-border">
                  <div className="flex items-center justify-between text-muted mb-4">
                    <span className="text-xs font-mono">ACTIVE TOKENS</span>
                    <Cpu className="w-4 h-4 text-accent-blue" />
                  </div>
                  <div className="font-display font-bold text-3xl text-white mb-1">{metricValue.toLocaleString()}</div>
                  <div className="text-xs text-emerald-400 font-mono">+12.4% this hour</div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-border">
                  <div className="flex items-center justify-between text-muted mb-4">
                    <span className="text-xs font-mono">CLUSTER LATENCY</span>
                    <Activity className="w-4 h-4 text-accent-violet" />
                  </div>
                  <div className="font-display font-bold text-3xl text-white mb-1">14.2ms</div>
                  <div className="text-xs text-emerald-400 font-mono">Optimal Performance</div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-border">
                  <div className="flex items-center justify-between text-muted mb-4">
                    <span className="text-xs font-mono">ACTIVE AGENTS</span>
                    <Users className="w-4 h-4 text-accent-cyan" />
                  </div>
                  <div className="font-display font-bold text-3xl text-white mb-1">248</div>
                  <div className="text-xs text-accent-blue font-mono">Running on Fluid Compute</div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-border">
                  <div className="flex items-center justify-between text-muted mb-4">
                    <span className="text-xs font-mono">OIDC SECURITY</span>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="font-display font-bold text-3xl text-emerald-400 mb-1">SECURE</div>
                  <div className="text-xs text-muted font-mono">Zero Trust Verified</div>
                </div>
              </div>

              {/* Interactive throughput chart */}
              <div className="glass-panel p-6 rounded-2xl border border-border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
                  <div>
                    <div className="font-display font-bold text-lg text-white">Compute Throughput</div>
                    <div className="text-xs font-mono text-muted mt-1">Interactive load telemetry · select a bar to inspect</div>
                  </div>
                  <div className="flex items-center gap-1 bg-background p-1 rounded-xl border border-border">
                    {(['24H', '7D', '30D'] as const).map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => {
                          setChartRange(range);
                          setActiveBar(chartData[range].values.length - 1);
                        }}
                        aria-pressed={chartRange === range}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                          chartRange === range ? 'bg-accent-blue text-white' : 'text-muted hover:text-white'
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <div className="h-52 flex items-end gap-1.5 sm:gap-3" role="group" aria-label={`${chartRange} compute throughput chart`}>
                    {currentChart.values.map((value, index) => {
                      const active = safeActiveBar === index;
                      return (
                        <button
                          key={`${chartRange}-${currentChart.labels[index]}`}
                          type="button"
                          onClick={() => setActiveBar(index)}
                          onFocus={() => setActiveBar(index)}
                          aria-label={`${currentChart.labels[index]}: ${value} percent load`}
                          aria-pressed={active}
                          className="group relative flex-1 h-full min-w-0 flex items-end rounded-lg focus-visible:outline-accent-blue"
                        >
                          <span
                            className={`block w-full rounded-t-md transition-[height,background-color,box-shadow] duration-500 ease-out ${
                              active
                                ? 'bg-gradient-to-t from-accent-blue to-accent-cyan shadow-[0_0_24px_rgba(59,130,246,0.35)]'
                                : 'bg-accent-blue/25 group-hover:bg-accent-blue/50 group-focus-visible:bg-accent-blue/50'
                            }`}
                            style={{ height: `${value}%` }}
                          />
                          <span className={`pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md border border-border bg-background px-2 py-1 text-[10px] font-mono text-white whitespace-nowrap transition-opacity ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>
                            {value}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex gap-1.5 sm:gap-3">
                    {currentChart.labels.map((label, index) => (
                      <div key={label} className="flex-1 text-center text-[9px] sm:text-[10px] font-mono text-muted truncate">
                        {label}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 rounded-xl bg-surface border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs font-mono text-muted">
                      SELECTED WINDOW: <span className="text-white">{currentChart.labels[safeActiveBar]}</span>
                    </span>
                    <span className="text-sm font-display font-bold text-white">
                      {currentChart.values[safeActiveBar]}% load · {Math.round(currentChart.values[safeActiveBar] * 12.4).toLocaleString()} {currentChart.unit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Activity Timeline & Project Status */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-border space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div className="font-display font-bold text-lg text-white">System Activity Timeline</div>
                    <button
                      onClick={() => setMetricValue(metricValue + 150)}
                      className="px-3 py-1 rounded-xl bg-surface border border-border text-xs font-mono text-muted hover:text-white"
                    >
                      Refresh Telemetry
                    </button>
                  </div>

                  <div className="space-y-4 font-mono text-xs">
                    <div className="flex items-start gap-4 p-3 rounded-xl bg-surface/60 border border-border/60">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-white font-medium">[SUCCESS] Agent Pipeline ORBIT-v4 synced vectors.</div>
                        <div className="text-muted mt-1">2 minutes ago • Region: us-east-1</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-3 rounded-xl bg-surface/60 border border-border/60">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" />
                      <div className="flex-1">
                        <div className="text-white font-medium">[DEPLOYMENT] NEXUS microfrontend zone promoted.</div>
                        <div className="text-muted mt-1">14 minutes ago • Rollout: 100%</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 p-3 rounded-xl bg-surface/60 border border-border/60">
                      <AlertCircle className="w-4 h-4 text-accent-blue mt-0.5" />
                      <div className="flex-1">
                        <div className="text-white font-medium">[INFO] Global Config store synchronized.</div>
                        <div className="text-muted mt-1">1 hour ago • Edge Cache Validated</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-border space-y-6">
                  <div className="font-display font-bold text-lg text-white pb-4 border-b border-border">
                    Active Zones
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between">
                      <div>
                        <div className="font-medium text-white text-sm">ORBIT Spatial UI</div>
                        <div className="text-xs text-muted font-mono mt-0.5">Production Cluster</div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between">
                      <div>
                        <div className="font-medium text-white text-sm">SYNTH Gen Engine</div>
                        <div className="text-xs text-muted font-mono mt-0.5">Edge Compute</div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="p-4 rounded-xl bg-surface border border-border flex items-center justify-between">
                      <div>
                        <div className="font-medium text-white text-sm">PRISM Shader Lab</div>
                        <div className="text-xs text-muted font-mono mt-0.5">Sandbox Isolated</div>
                      </div>
                      <span className="w-2.5 h-2.5 rounded-full bg-accent-blue" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'pipelines' && (
            <div className="py-12 text-center space-y-4">
              <Terminal className="w-12 h-12 text-accent-blue mx-auto animate-pulse" />
              <div className="font-display font-bold text-2xl text-white">Active AI Agent Pipelines</div>
              <p className="text-muted text-sm font-light max-w-md mx-auto">
                All multi-model routing pipelines are operating at peak efficiency through Vercel AI Gateway.
              </p>
            </div>
          )}

          {activeTab === 'nodes' && (
            <div className="py-12 text-center space-y-4">
              <Server className="w-12 h-12 text-accent-violet mx-auto" />
              <div className="font-display font-bold text-2xl text-white">Global Edge Nodes</div>
              <p className="text-muted text-sm font-light max-w-md mx-auto">
                32 edge regions active across Americas, EMEA, and Asia-Pacific.
              </p>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="py-12 text-center space-y-4">
              <ShieldCheck className="w-12 h-12 text-emerald-400 mx-auto" />
              <div className="font-display font-bold text-2xl text-white">Security & OIDC Status</div>
              <p className="text-muted text-sm font-light max-w-md mx-auto">
                Vercel Firewall active. Zero vulnerabilities detected in recent Security Review.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
