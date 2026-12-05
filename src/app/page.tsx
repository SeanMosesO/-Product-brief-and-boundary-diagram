import React from 'react';
import { UserFlowMap, Flow } from '../components/UserFlowMap';
import flowsData from '../data/flows.json';

const flows: Flow[] = flowsData;

export default function FlowsPage() {
  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <header className="mx-auto mb-6 max-w-4xl px-6">
        <h1 className="text-3xl font-bold text-slate-900">AI System User Flows</h1>
        <p className="mt-1 text-sm text-slate-600">
          Interactive reference map of standard and fallback user interaction states.
        </p>
      </header>
      <UserFlowMap flows={flows} />
    </main>
  );
}