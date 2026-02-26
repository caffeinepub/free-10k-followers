import { Heart } from 'lucide-react';

export default function AppFooter() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(window.location.hostname || 'free-10k-followers');

  return (
    <footer className="border-t border-border py-5 px-4 mt-8">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>© {year} Free 10K Followers. All rights reserved.</span>
        <span className="flex items-center gap-1">
          Built with{' '}
          <Heart className="w-3 h-3 text-coral fill-coral mx-0.5" />
          {' '}using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal hover:underline font-medium"
          >
            caffeine.ai
          </a>
        </span>
      </div>
    </footer>
  );
}
