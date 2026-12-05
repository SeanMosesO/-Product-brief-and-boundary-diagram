import React from 'react';

export interface FlowStep {
  id: string;
  actor: string;
  description: string;
  isFallback: boolean;
}

export interface Flow {
  id: string;
  name: string;
  steps: FlowStep[];
}

export interface UserFlowMapProps {
  flows: Flow[];
}

export const UserFlowMap: React.FC<UserFlowMapProps> = ({ flows }) => {
  if (!flows || flows.length === 0) {
    return (
      <section aria-label="User Interaction Flows">
        <p>No user flows available.</p>
      </section>
    );
  }

  return (
    <section
      aria-label="User Interaction Flows"
      className="mx-auto max-w-4xl space-y-8 p-6 text-slate-900"
    >
      {flows.map((flow) => {
        const headingId = `flow-heading-${flow.id}`;

        return (
          <article
            key={flow.id}
            aria-labelledby={headingId}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2
              id={headingId}
              className="mb-4 text-xl font-semibold tracking-tight text-slate-900"
            >
              {flow.name}
            </h2>

            <ol className="space-y-3" aria-label={`${flow.name} steps`}>
              {flow.steps.map((step, index) => {
                const isFallback = step.isFallback;

                return (
                  <li
                    key={step.id}
                    aria-label={
                      isFallback
                        ? `Step ${index + 1} (Fallback state): ${step.actor}`
                        : `Step ${index + 1}: ${step.actor}`
                    }
                    className={
                      isFallback
                        ? 'flex items-start gap-3 rounded-lg border border-amber-400 bg-amber-50 p-4 text-amber-950'
                        : 'flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-800'
                    }
                  >
                    <span
                      aria-hidden="true"
                      className={
                        isFallback
                          ? 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white'
                          : 'flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white'
                      }
                    >
                      {index + 1}
                    </span>

                    <div className="flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded bg-white px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-slate-800 ring-1 ring-inset ring-slate-300">
                          {step.actor}
                        </span>

                        {isFallback && (
                          <span className="inline-flex items-center gap-1 rounded bg-amber-200 px-2 py-0.5 text-xs font-semibold text-amber-950">
                            <span aria-hidden="true">⚠</span>
                            <span>Fallback State</span>
                          </span>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </article>
        );
      })}
    </section>
  );
};

export default UserFlowMap;