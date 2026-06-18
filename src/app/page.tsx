'use client';

import { useMemo, useState } from 'react';
import CountdownTimer from '../components/CountdownTimer';

type ToastStatus = 'pending' | 'success' | 'failed' | 'idle';

type ToastState = {
  status: ToastStatus;
  message: string;
};

const sampleToasts: Array<Omit<ToastState, 'status'>> = [];

function ToastBanner({ status, message }: { status: Exclude<ToastStatus, 'idle'>; message: string }) {
  const config = {
    pending: {
      border: 'border-sky-500/30',
      ring: 'ring-sky-500/10',
      text: 'text-sky-100',
      icon: '⏳',
      bg: 'bg-sky-500/10',
    },
    success: {
      border: 'border-emerald-500/30',
      ring: 'ring-emerald-500/10',
      text: 'text-emerald-100',
      icon: '✔️',
      bg: 'bg-emerald-500/10',
    },
    failed: {
      border: 'border-rose-500/30',
      ring: 'ring-rose-500/10',
      text: 'text-rose-100',
      icon: '⚠️',
      bg: 'bg-rose-500/10',
    },
  };

  const style = config[status];

  return (
    <div className={`rounded-3xl border p-4 shadow-sm ${style.bg} ${style.border} ${style.ring}`}>
      <div className="flex items-center gap-3 text-sm font-semibold leading-6">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 text-xl">{style.icon}</span>
        <span className={style.text}>{message}</span>
      </div>
    </div>
  );
}

export default function Page() {
  const [isConnected, setIsConnected] = useState(false);
  const [toast, setToast] = useState<ToastState>({ status: 'idle', message: '' });
  const [hasCountdownExpired, setHasCountdownExpired] = useState(false);
  const [lockedAmount] = useState('128,320 XLM');

  const expirationTimestamp = useMemo(() => Date.now() + 1000 * 60 * 60 * 12 + 1000 * 60 * 28 + 1000 * 17, []);
  const walletLabel = isConnected ? 'GB...3XYZ' : 'Connect Freighter Wallet';

  const handleConnectToggle = () => {
    setIsConnected((current) => !current);
    setToast({ status: 'idle', message: '' });
  };

  const handleClaimTokens = () => {
    setToast({ status: 'pending', message: 'Claim request pending on the network...' });

    window.setTimeout(() => {
      setToast({ status: 'success', message: 'Claim successful. Tokens are now available.' });
    }, 1600);
  };

  const exampleBanners = [
    {
      status: 'pending' as const,
      message: 'Pending: awaiting transaction confirmation.',
    },
    {
      status: 'success' as const,
      message: 'Success: claim completed successfully.',
    },
    {
      status: 'failed' as const,
      message: 'Failed: transaction could not be processed.',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5 shadow-2xl shadow-slate-950/20 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.26em] text-sky-300/80">Stellar Vault</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-100 sm:text-4xl">Time-Lock Vault Dashboard</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Monitor locked assets, countdown expiration, and claim tokens when your vault unlocks.
            </p>
          </div>

          <button
            type="button"
            onClick={handleConnectToggle}
            className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900/95"
          >
            {walletLabel}
          </button>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.8fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800/80 bg-gradient-to-br from-slate-900/95 to-slate-950/80 p-6 shadow-xl shadow-slate-950/40">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">Locked Token Amount</p>
                  <h2 className="mt-3 text-5xl font-semibold tracking-tight text-white">{lockedAmount}</h2>
                </div>
                <div className="rounded-3xl bg-slate-900/90 px-4 py-3 text-slate-300 shadow-inner shadow-black/20">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Vault Tier</p>
                  <p className="mt-1 text-xl font-medium text-slate-100">Stellar Lock 2.0</p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-white/5">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Network</p>
                  <p className="mt-3 text-lg font-medium text-slate-100">Stellar</p>
                </div>
                <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-white/5">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Vault Status</p>
                  <p className="mt-3 text-lg font-medium text-emerald-300">Locked</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-[2rem] border border-slate-800/80 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Timeline</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Lock expiration timer</h2>
                </div>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                  Auto claim ready
                </span>
              </div>
              <CountdownTimer expirationTimestamp={expirationTimestamp} onExpire={() => setHasCountdownExpired(true)} />

              <button
                type="button"
                onClick={handleClaimTokens}
                disabled={!hasCountdownExpired}
                className="mt-4 inline-flex w-full items-center justify-center rounded-3xl border border-slate-700/80 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-900/95 disabled:cursor-not-allowed disabled:border-slate-700/50 disabled:bg-slate-900/60 disabled:text-slate-500"
              >
                Claim Tokens
              </button>
              <p className="text-sm leading-6 text-slate-400">
                The claim button becomes active when the countdown reaches zero. This simulates the hook where the client SDK would trigger the withdrawal flow.
              </p>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/90 p-6 shadow-xl shadow-slate-950/20">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Live feedback</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Transaction banners</h2>
                </div>
                <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                  Status UI
                </span>
              </div>

              {toast.status !== 'idle' ? (
                <div className="mt-6">
                  <ToastBanner status={toast.status} message={toast.message} />
                </div>
              ) : (
                <div className="mt-6 rounded-3xl border border-dashed border-slate-700/80 bg-slate-950/80 p-5 text-slate-400">
                  <p className="text-sm">Will display the current transaction state once you claim tokens.</p>
                </div>
              )}
            </div>

            <div className="rounded-[2rem] border border-slate-800/80 bg-gradient-to-b from-slate-900/90 to-slate-950/80 p-6 shadow-xl shadow-slate-950/20">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">State examples</p>
              <div className="mt-5 grid gap-4">
                {exampleBanners.map((entry) => (
                  <ToastBanner key={entry.status} status={entry.status} message={entry.message} />
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
