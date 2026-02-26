import { useState } from 'react';
import { useRegister } from '../hooks/useQueries';
import { useGetProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Rocket, Trophy, Zap } from 'lucide-react';
import { SiInstagram } from 'react-icons/si';

interface RegisterScreenProps {
  onRegister: (username: string) => void;
}

export default function RegisterScreen({ onRegister }: RegisterScreenProps) {
  const [inputUsername, setInputUsername] = useState('');
  const [error, setError] = useState('');
  const [existingUsername, setExistingUsername] = useState<string | null>(null);

  const registerMutation = useRegister();
  const existingProfileQuery = useGetProfile(existingUsername);

  const handleRegister = async () => {
    const trimmed = inputUsername.trim();
    if (!trimmed) {
      setError('Please enter your Instagram username');
      return;
    }
    if (trimmed.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(trimmed)) {
      setError('Only letters, numbers, and underscores allowed');
      return;
    }
    setError('');

    try {
      await registerMutation.mutateAsync(trimmed);
      onRegister(trimmed);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('already exists')) {
        setError('Username already taken. Try a different one or use "Continue" to log in.');
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  const handleContinueExisting = () => {
    const trimmed = inputUsername.trim();
    if (!trimmed) {
      setError('Please enter your Instagram username');
      return;
    }
    onRegister(trimmed);
  };

  const isAlreadyExists = error.includes('already taken');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, oklch(0.82 0.18 185), transparent)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, oklch(0.72 0.22 350), transparent)' }} />
      </div>

      <div className="w-full max-w-md animate-fade-in relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4 animate-float">
            <img
              src="/assets/generated/app-logo-15k.dim_256x256.png"
              alt="Free 15K Instagram Followers"
              className="w-24 h-24 rounded-2xl animate-pulse-glow"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/assets/generated/app-logo.dim_256x256.png';
              }}
            />
          </div>
          <h1 className="text-4xl font-display font-extrabold text-gradient mb-2">
            Free 15K Followers
          </h1>
          <p className="text-muted-foreground text-center text-sm flex items-center gap-1.5 justify-center">
            <SiInstagram className="w-4 h-4 text-coral" />
            Grow your Instagram to 15,000 followers!
          </p>
        </div>

        {/* 5K Fast Track promo badge */}
        <div className="mb-6 flex items-center justify-center">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal/20 to-coral/20 border border-teal/40 shadow-glow-teal">
            <Zap className="w-4 h-4 text-teal shrink-0" />
            <span className="text-sm font-bold text-foreground">
              New: <span className="text-gradient">5K Fast Track</span> — Get 5K Instagram Followers Fast!
            </span>
            <SiInstagram className="w-4 h-4 text-coral shrink-0" />
          </div>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { icon: Zap, label: '5K Fast Track', color: 'text-teal' },
            { icon: Trophy, label: 'Leaderboard', color: 'text-coral' },
            { icon: SiInstagram, label: '15K Goal', color: 'text-teal' },
          ].map(({ icon: Icon, label, color }) => (
            <div key={label} className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border">
              <Icon className={`w-5 h-5 ${color}`} />
              <span className="text-xs font-medium text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>

        {/* Registration form */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
          <h2 className="text-xl font-display font-bold mb-1">Get Started</h2>
          <p className="text-muted-foreground text-sm mb-5">
            Enter your Instagram username to create your profile or continue with an existing one.
          </p>

          <div className="space-y-3">
            <div>
              <Input
                placeholder="Enter your Instagram username"
                value={inputUsername}
                onChange={(e) => {
                  setInputUsername(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleRegister()}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground h-11 rounded-xl"
                maxLength={30}
              />
              {error && (
                <p className="text-destructive text-xs mt-1.5">{error}</p>
              )}
            </div>

            <Button
              onClick={handleRegister}
              disabled={registerMutation.isPending || !inputUsername.trim()}
              className="w-full h-11 rounded-xl bg-gradient-brand text-background font-semibold btn-glow border-0"
            >
              {registerMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                  Creating Profile...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Rocket className="w-4 h-4" />
                  Start Growing on Instagram
                </span>
              )}
            </Button>

            {isAlreadyExists && (
              <Button
                variant="outline"
                onClick={handleContinueExisting}
                className="w-full h-11 rounded-xl border-border"
              >
                Continue with existing account
              </Button>
            )}
          </div>
        </div>

        {/* Social proof */}
        <p className="text-center text-xs text-muted-foreground mt-6 flex items-center justify-center gap-1">
          <SiInstagram className="w-3.5 h-3.5" />
          Join thousands growing their Instagram accounts
        </p>
      </div>
    </div>
  );
}
