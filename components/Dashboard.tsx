'use client';

import { useState } from 'react';
import { Activity, ShieldCheck, Cpu, Terminal, Users, Server, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'pipelines' | 'nodes' | 'security'>('overview');
  const [metricValue, setMetricValue] = useState(4820);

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
