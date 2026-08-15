export default function Home() {
  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-fg">autheo.dev DevHub</h1>
        <p className="text-lg text-secondary max-w-2xl">
          Local-first serverless platform for automating developer workflows. Built with the green lightning theme.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-card border border-border rounded-lg hover:border-accent transition">
          <div className="text-2xl mb-3">⚡</div>
          <h2 className="text-lg font-semibold text-fg mb-2">Lightning Fast</h2>
          <p className="text-secondary text-sm">Neon green accents. Optimized for speed. Auto dark mode.</p>
        </div>

        <div className="p-6 bg-card border border-border rounded-lg hover:border-accent transition">
          <div className="text-2xl mb-3">🟢</div>
          <h2 className="text-lg font-semibold text-fg mb-2">Green Theme</h2>
          <p className="text-secondary text-sm">Semantic HSL colors. Light & dark modes. Fully responsive.</p>
        </div>

        <div className="p-6 bg-card border border-border rounded-lg hover:border-accent transition">
          <div className="text-2xl mb-3">🚀</div>
          <h2 className="text-lg font-semibold text-fg mb-2">Ready for Vercel</h2>
          <p className="text-secondary text-sm">Deploy in seconds. Next.js 16. TypeScript. Tailwind CSS.</p>
        </div>
      </div>

      <div className="mt-12 p-8 bg-subtle border border-border-strong rounded-lg">
        <h2 className="text-2xl font-semibold text-fg mb-4">Color System</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="h-12 bg-accent rounded-md mb-2"></div>
            <p className="text-sm font-mono text-secondary">#22C55E</p>
            <p className="text-xs text-muted">Accent (Light)</p>
          </div>
          <div>
            <div className="h-12 dark:bg-accent bg-accent/20 rounded-md mb-2"></div>
            <p className="text-sm font-mono text-secondary">#6DF55E</p>
            <p className="text-xs text-muted">Accent (Dark)</p>
          </div>
          <div>
            <div className="h-12 bg-card border border-border rounded-md mb-2"></div>
            <p className="text-sm font-mono text-secondary">#FFFFFF</p>
            <p className="text-xs text-muted">Card</p>
          </div>
          <div>
            <div className="h-12 bg-bg rounded-md mb-2"></div>
            <p className="text-sm font-mono text-secondary">#F7FEF4</p>
            <p className="text-xs text-muted">Background</p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center space-y-4">
        <p className="text-secondary">Ready to deploy?</p>
        <div className="flex gap-4 justify-center">
          <a
            href="https://vercel.com/new"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-accent text-accent-fg rounded-lg font-semibold hover:opacity-90 transition"
          >
            Deploy to Vercel
          </a>
          <a
            href="https://github.com/SolutionsAsService/autheo.dev_UI_test"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-card border border-border text-fg rounded-lg font-semibold hover:border-accent transition"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
