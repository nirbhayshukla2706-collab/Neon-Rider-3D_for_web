import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#050510] text-white p-6 text-center font-sans">
          <div className="max-w-md rounded-2xl border border-cyan-500/40 bg-slate-950/90 p-6 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
            <h1 className="text-xl font-black tracking-wider text-cyan-300 mb-2">
              NEON RIDER 3D
            </h1>
            <p className="text-sm text-gray-300 mb-4">
              Unable to initialize 3D graphics or load the game cleanly ({this.state.errorMessage}).
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 text-black font-black text-xs tracking-wider uppercase cursor-pointer hover:bg-cyan-400 transition-colors"
            >
              Reload Game
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
