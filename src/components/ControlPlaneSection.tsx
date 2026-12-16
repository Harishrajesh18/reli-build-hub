import { useState } from 'react';
import { ChevronDown, Play, Terminal } from 'lucide-react';
import {
  CONTROL_PLANE_NODES,
  CONTROL_PLANE_SCENARIOS,
  WORKSTREAMS,
  type ControlPlaneNode,
  type ControlPlaneScenario,
} from '@/content';
import { Split } from '@/lib/motion';

const ControlPlaneSection = () => {
  const [selectedNodeId, setSelectedNodeId] = useState<ControlPlaneNode['id']>('eks');
  const [selectedScenarioId, setSelectedScenarioId] =
    useState<ControlPlaneScenario['id']>('eks-upgrade');
  const [openWorkstream, setOpenWorkstream] = useState<string>(WORKSTREAMS[0].slug);

  const activeNode =
    CONTROL_PLANE_NODES.find((node) => node.id === selectedNodeId) ?? CONTROL_PLANE_NODES[0];
  const activeScenario =
    CONTROL_PLANE_SCENARIOS.find((scenario) => scenario.id === selectedScenarioId) ??
    CONTROL_PLANE_SCENARIOS[0];

  const handleScenarioSelect = (scenario: ControlPlaneScenario) => {
    setSelectedScenarioId(scenario.id);
    setSelectedNodeId(scenario.targetNode);
  };

  return (
    <section
      id="operations"
      aria-labelledby="operations-heading"
      className="py-20 md:py-28 section-rule blueprint-grid"
    >
      <div className="container mx-auto px-4 md:px-6 space-y-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--page-line)] pb-4">
          <span className="section-kicker">02 / Live Cloud Operations</span>
          <span className="font-mono text-xs text-muted-foreground">
            Interactive AWS &amp; EKS Workflow Explorer (Illustrative)
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <Split
              text="How I run AWS infrastructure in practice."
              as="h2"
              className="text-3xl md:text-4xl font-bold leading-[1.08] text-foreground"
            />
          </div>
          <p className="lg:col-span-5 text-sm md:text-base text-[var(--fg-2)] leading-relaxed">
            Select any layer of the stack or trigger an operational scenario below to inspect how I
            approach AWS EKS upgrades, troubleshooting, and team-ready AWS Quick Automations.
          </p>
        </div>

        {/* Interactive Control Plane Panel */}
        <div className="blueprint-panel p-5 md:p-7 space-y-6" data-reveal="">
          {/* Scenario Triggers */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--page-line)]">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <Terminal className="w-4 h-4 text-[var(--page-accent)]" />
              <span>Runbook Simulator</span>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Operational scenarios">
              {CONTROL_PLANE_SCENARIOS.map((scenario) => {
                const isPressed = scenario.id === selectedScenarioId;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    aria-pressed={isPressed}
                    onClick={() => handleScenarioSelect(scenario)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono border transition-colors ${
                      isPressed
                        ? 'bg-[var(--page-accent)] text-[#0b0f14] border-[var(--page-accent)] font-semibold'
                        : 'bg-[var(--bg)] text-foreground border-[var(--page-line)] hover:border-[var(--page-accent)]'
                    }`}
                  >
                    <Play className="w-3 h-3" />
                    <span>{scenario.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Node Clickable Cloud Architecture */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3" role="group" aria-label="Cloud architecture layers">
            {CONTROL_PLANE_NODES.map((node) => {
              const isSelected = node.id === selectedNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`text-left p-4 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-[#0b0f14] border-[var(--accent-2)] shadow-[0_0_0_1px_rgba(56,189,248,0.35)]'
                      : 'bg-[#0b0f14]/60 border-[var(--page-line)] hover:border-[var(--fg-2)]/40'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className={isSelected ? 'text-[var(--accent-2)]' : 'text-muted-foreground'}>
                      {node.index} / {node.layer}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected ? 'bg-[var(--accent-2)]' : 'bg-emerald-500/60'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-base font-semibold text-foreground mt-2">{node.title}</div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {node.tools.slice(0, 2).map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded bg-[var(--bg-2)] border border-[var(--page-line)] font-mono text-[11px] text-[var(--fg-2)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Synchronized Layer Details + Scenario Playbook Output */}
          <div className="grid lg:grid-cols-12 gap-5 pt-2">
            <div className="lg:col-span-5 p-4 rounded-lg bg-[#0b0f14] border border-[var(--page-line)] space-y-3">
              <div className="font-mono text-xs text-[var(--accent-2)] uppercase tracking-wider">
                Selected Layer — {activeNode.title}
              </div>
              <p className="text-sm text-[var(--fg-2)] leading-relaxed">{activeNode.summary}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeNode.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-1 rounded bg-[var(--bg-2)] border border-[var(--page-line)] font-mono text-xs text-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="lg:col-span-7 p-4 rounded-lg bg-[#0b0f14] border border-[var(--page-line)] space-y-3"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--page-accent)] uppercase tracking-wider">
                  Playbook: {activeScenario.label}
                </span>
                <span className="px-2 py-0.5 rounded border border-[var(--page-line)] bg-[var(--bg-2)] font-mono text-xs text-foreground">
                  {activeScenario.badge}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{activeScenario.context}</p>
              <ol className="space-y-2 text-xs sm:text-sm text-[var(--fg-2)] font-mono">
                {activeScenario.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="text-[var(--page-accent)] tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span className="font-sans">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="pt-2 border-t border-[var(--page-line)] text-xs text-emerald-300 font-mono">
                Outcome: {activeScenario.outcome}
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Workstreams Index */}
        <div className="space-y-3" data-reveal="">
          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Core Production Workstreams
          </div>

          <div className="border-t border-[var(--page-line)] divide-y divide-[var(--page-line)]">
            {WORKSTREAMS.map((work) => {
              const isOpen = openWorkstream === work.slug;
              return (
                <div key={work.slug} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenWorkstream(isOpen ? '' : work.slug)}
                    className="w-full text-left flex items-start justify-between gap-4 group"
                  >
                    <div className="grid md:grid-cols-12 gap-2 md:gap-6 flex-1 items-baseline">
                      <span className="md:col-span-1 font-mono text-xs text-[var(--page-accent)] tabular-nums">
                        {work.index}
                      </span>
                      <div className="md:col-span-6">
                        <h3 className="text-lg md:text-xl font-semibold text-foreground group-hover:text-[var(--page-accent)] transition-colors">
                          {work.title}
                        </h3>
                        <p className="font-mono text-xs text-muted-foreground mt-1">
                          {work.kicker}
                        </p>
                      </div>
                      <p className="md:col-span-5 text-sm text-[var(--fg-2)]">{work.summary}</p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground shrink-0 mt-1 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[var(--page-accent)]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-5 md:pl-[8.333%] grid md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-[var(--bg-2)] border border-[var(--page-line)] space-y-1.5">
                        <div className="font-mono text-xs text-muted-foreground uppercase">
                          Operational Challenge
                        </div>
                        <p className="text-sm text-[var(--fg-2)] leading-relaxed">
                          {work.problem}
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-[var(--bg-2)] border border-[var(--page-line)] space-y-2">
                        <div className="font-mono text-xs text-[var(--page-accent)] uppercase">
                          Execution &amp; Stack
                        </div>
                        <p className="text-sm text-[var(--fg-2)] leading-relaxed">
                          {work.approach}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {work.stack.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 rounded bg-[#0b0f14] border border-[var(--page-line)] font-mono text-xs text-foreground"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ControlPlaneSection;
