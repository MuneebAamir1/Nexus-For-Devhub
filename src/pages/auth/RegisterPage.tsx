import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, CircleDollarSign, Building2, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { UserRole } from '../../types';

// Password strength types
type PasswordStrength = 'weak' | 'medium' | 'strong';

// Password strength calculation function
const calculatePasswordStrength = (password: string): { strength: PasswordStrength; score: number } => {
  let score = 0;

  if (!password) {
    return { strength: 'weak', score: 0 };
  }

  // Length check (minimum 8 characters)
  if (password.length >= 8) score += 1;
  // Length check (12+ characters)
  if (password.length >= 12) score += 1;

  // Number check
  if (/\d/.test(password)) score += 1;

  // Special character check
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;

  // Uppercase check
  if (/[A-Z]/.test(password)) score += 1;

  // Determine strength based on score
  let strength: PasswordStrength;
  if (score <= 2) {
    strength = 'weak';
  } else if (score <= 4) {
    strength = 'medium';
  } else {
    strength = 'strong';
  }

  return { strength, score };
};

// Password strength indicator component
const PasswordStrengthIndicator: React.FC<{ password: string }> = ({ password }) => {
  const { strength, score } = calculatePasswordStrength(password);

  if (!password) return null;

  const getColor = () => {
    switch (strength) {
      case 'weak':
        return 'bg-red-500/100';
      case 'medium':
        return 'bg-yellow-500';
      case 'strong':
        return 'bg-green-500';
    }
  };

  const getWidth = () => {
    const percentage = Math.min((score / 5) * 100, 100);
    return `${percentage}%`;
  };

  const getLabel = () => {
    switch (strength) {
      case 'weak':
        return 'Weak';
      case 'medium':
        return 'Medium';
      case 'strong':
        return 'Strong';
    }
  };

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-[#5a5a73]">Password strength</span>
        <span className={`text-xs font-medium ${strength === 'weak' ? 'text-red-400' :
          strength === 'medium' ? 'text-yellow-500' :
            'text-green-500'
          }`}>
          {getLabel()}
        </span>
      </div>
      <div className="w-full h-2 bg-[#2a2a3d] rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${getColor()}`}
          style={{ width: getWidth() }}
        />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-[#5a5a73]">
        <div className={`flex items-center ${password.length >= 8 ? 'text-green-600' : ''}`}>
          {password.length >= 8 ? <CheckCircle size={12} className="mr-1" /> : <XCircle size={12} className="mr-1" />}
          8+ characters
        </div>
        <div className={`flex items-center ${/[A-Z]/.test(password) ? 'text-green-600' : ''}`}>
          {/[A-Z]/.test(password) ? <CheckCircle size={12} className="mr-1" /> : <XCircle size={12} className="mr-1" />}
          Uppercase letter
        </div>
        <div className={`flex items-center ${/\d/.test(password) ? 'text-green-600' : ''}`}>
          {/\d/.test(password) ? <CheckCircle size={12} className="mr-1" /> : <XCircle size={12} className="mr-1" />}
          Number
        </div>
        <div className={`flex items-center ${/[!@#$%^&*(),.?":{}|<>]/.test(password) ? 'text-green-600' : ''}`}>
          {/[!@#$%^&*(),.?":{}|<>]/.test(password) ? <CheckCircle size={12} className="mr-1" /> : <XCircle size={12} className="mr-1" />}
          Special character
        </div>
      </div>
    </div>
  );
};

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('entrepreneur');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      await register(name, email, password, role);
      // Redirect based on user role
      navigate(role === 'entrepreneur' ? '/dashboard/entrepreneur' : '/dashboard/investor');
    } catch (err) {
      setError((err as Error).message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-12 h-12 bg-gold-400 rounded-md flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
              <path d="M20 7H4C2.89543 7 2 7.89543 2 9V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19V9C22 7.89543 21.1046 7 20 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 21V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-[#f0f0f5]">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-[#8b8ba3]">
          Join Business Nexus to connect with partners
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-[#12121a] py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {error && (
            <div className="mb-4 bg-error-50 border border-error-500 text-error-700 px-4 py-3 rounded-md flex items-start">
              <AlertCircle size={18} className="mr-2 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-[#d0d0dd] mb-1">
                I am registering as a
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className={`py-3 px-4 border rounded-md flex items-center justify-center transition-colors ${role === 'entrepreneur'
                    ? 'border-primary-500 bg-gold-400/10 text-gold-400'
                    : 'border-[#3d3d56] text-[#d0d0dd] hover:bg-[#0a0a0f]'
                    }`}
                  onClick={() => setRole('entrepreneur')}
                >
                  <Building2 size={18} className="mr-2" />
                  Entrepreneur
                </button>

                <button
                  type="button"
                  className={`py-3 px-4 border rounded-md flex items-center justify-center transition-colors ${role === 'investor'
                    ? 'border-primary-500 bg-gold-400/10 text-gold-400'
                    : 'border-[#3d3d56] text-[#d0d0dd] hover:bg-[#0a0a0f]'
                    }`}
                  onClick={() => setRole('investor')}
                >
                  <CircleDollarSign size={18} className="mr-2" />
                  Investor
                </button>
              </div>
            </div>

            <Input
              label="Full name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              fullWidth
              startAdornment={<User size={18} />}
            />

            <Input
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              startAdornment={<Mail size={18} />}
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              startAdornment={<Lock size={18} />}
            />

            {/* Password Strength Indicator */}
            <PasswordStrengthIndicator password={password} />

            <Input
              label="Confirm password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              fullWidth
              startAdornment={<Lock size={18} />}
            />

            <div className="flex items-center">
              <input
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-4 w-4 text-gold-400 focus:ring-primary-500 border-[#3d3d56] rounded"
              />
              <label htmlFor="terms" className="ml-2 block text-sm text-[#f0f0f5]">
                I agree to the{' '}
                <a href="#" className="font-medium text-gold-400 hover:text-primary-500">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="font-medium text-gold-400 hover:text-primary-500">
                  Privacy Policy
                </a>
              </label>
            </div>

            <Button
              type="submit"
              fullWidth
              isLoading={isLoading}
            >
              Create account
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#3d3d56]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#12121a] text-[#5a5a73]">Or</span>
              </div>
            </div>

            <div className="mt-2 text-center">
              <p className="text-sm text-[#8b8ba3]">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-gold-400 hover:text-primary-500">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};