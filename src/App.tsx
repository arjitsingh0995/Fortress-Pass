import React, { useState, useEffect, useCallback } from 'react';
import { 
  Shield, 
  ShieldCheck, 
  ShieldAlert, 
  RefreshCw, 
  Copy, 
  Check, 
  Eye, 
  EyeOff, 
  Info,
  Lock,
  Zap,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { checkPasswordStrength, generatePassword, StrengthLevel, StrengthResult } from './utils';

export default function App() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState<StrengthResult | null>(null);
  const [copied, setCopied] = useState(false);
  
  // Generator options
  const [genOptions, setGenOptions] = useState({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true,
  });

  useEffect(() => {
    setStrength(checkPasswordStrength(password));
  }, [password]);

  const handleGenerate = useCallback(() => {
    const newPass = generatePassword(genOptions);
    setPassword(newPass);
    setShowPassword(true);
  }, [genOptions]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  const getStrengthColor = (level: StrengthLevel) => {
    switch (level) {
      case StrengthLevel.VERY_STRONG: return 'bg-emerald-500';
      case StrengthLevel.STRONG: return 'bg-green-500';
      case StrengthLevel.GOOD: return 'bg-yellow-500';
      case StrengthLevel.FAIR: return 'bg-orange-500';
      case StrengthLevel.WEAK: return 'bg-red-500';
      default: return 'bg-slate-200';
    }
  };

  const getStrengthTextColor = (level: StrengthLevel) => {
    switch (level) {
      case StrengthLevel.VERY_STRONG: return 'text-emerald-600';
      case StrengthLevel.STRONG: return 'text-green-600';
      case StrengthLevel.GOOD: return 'text-yellow-600';
      case StrengthLevel.FAIR: return 'text-orange-600';
      case StrengthLevel.WEAK: return 'text-red-600';
      default: return 'text-slate-400';
    }
  };

  const getStrengthIcon = (level: StrengthLevel) => {
    if (level === StrengthLevel.VERY_STRONG || level === StrengthLevel.STRONG) {
      return <ShieldCheck className="w-6 h-6 text-emerald-500" />;
    }
    if (level === StrengthLevel.GOOD || level === StrengthLevel.FAIR) {
      return <Shield className="w-6 h-6 text-yellow-500" />;
    }
    return <ShieldAlert className="w-6 h-6 text-red-500" />;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100">
      <div className="max-w-2xl mx-auto px-6 py-12 md:py-24">
        
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 text-white mb-6 shadow-xl shadow-indigo-200"
          >
            <Lock className="w-8 h-8" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-slate-900 mb-3"
          >
            Fortress Pass
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-md mx-auto"
          >
            Check your password's security or generate a cryptographically strong one in seconds.
          </motion.p>
        </header>

        <main className="space-y-8">
          
          {/* Input Section */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Zap className="w-4 h-4" /> Analyzer
              </h2>
              <button 
                onClick={handleGenerate}
                className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Quick Suggest
              </button>
            </div>

            <div className="relative group">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password..."
                className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl px-6 py-5 text-xl font-mono transition-all outline-none placeholder:text-slate-300"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => copyToClipboard(password)}
                  disabled={!password}
                  className={`p-2 transition-all rounded-lg ${copied ? 'bg-emerald-50 text-emerald-600' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Strength Indicator */}
            <AnimatePresence mode="wait">
              {password && strength && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-8 pt-8 border-t border-slate-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {getStrengthIcon(strength.level)}
                      <div>
                        <p className={`text-lg font-bold ${getStrengthTextColor(strength.level)}`}>
                          {strength.level}
                        </p>
                        <p className="text-xs text-slate-400">Security Score: {strength.score}/100</p>
                      </div>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${strength.score}%` }}
                      className={`h-full transition-all duration-500 ${getStrengthColor(strength.level)}`}
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'ABC', active: strength.hasUppercase },
                      { label: 'abc', active: strength.hasLowercase },
                      { label: '123', active: strength.hasNumber },
                      { label: '#$&', active: strength.hasSymbol },
                    ].map((item) => (
                      <div 
                        key={item.label}
                        className={`flex items-center justify-center py-2 rounded-xl text-xs font-bold border transition-all ${
                          item.active 
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-600' 
                            : 'bg-white border-slate-100 text-slate-300'
                        }`}
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>

                  {strength.feedback.length > 0 && (
                    <div className="mt-6 space-y-2">
                      {strength.feedback.map((msg, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-slate-500">
                          <ChevronRight className="w-4 h-4 mt-0.5 text-indigo-400" />
                          <span>{msg}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Generator Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2 mb-8">
              <RefreshCw className="w-4 h-4" /> Generator Settings
            </h2>

            <div className="space-y-8">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium text-slate-700">Password Length</label>
                  <span className="text-lg font-mono font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">
                    {genOptions.length}
                  </span>
                </div>
                <input
                  type="range"
                  min="8"
                  max="64"
                  value={genOptions.length}
                  onChange={(e) => setGenOptions({ ...genOptions, length: parseInt(e.target.value) })}
                  className="w-full h-2 bg-slate-100 rounded-full appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'includeUppercase', label: 'Uppercase (A-Z)' },
                  { id: 'includeLowercase', label: 'Lowercase (a-z)' },
                  { id: 'includeNumbers', label: 'Numbers (0-9)' },
                  { id: 'includeSymbols', label: 'Symbols (!@#$)' },
                ].map((opt) => (
                  <label 
                    key={opt.id}
                    className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-transparent hover:border-indigo-200 cursor-pointer transition-all group"
                  >
                    <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900">{opt.label}</span>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={genOptions[opt.id as keyof typeof genOptions] as boolean}
                        onChange={() => setGenOptions({ 
                          ...genOptions, 
                          [opt.id]: !genOptions[opt.id as keyof typeof genOptions] 
                        })}
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </div>
                  </label>
                ))}
              </div>

              <button
                onClick={handleGenerate}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl shadow-lg shadow-indigo-100 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
              >
                <RefreshCw className="w-5 h-5" /> Generate Secure Password
              </button>
            </div>
          </motion.section>

          {/* Tips Section */}
          <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-start gap-4 p-6 rounded-2xl bg-indigo-50/50 border border-indigo-100"
          >
            <Info className="w-6 h-6 text-indigo-500 shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-indigo-900 mb-1">Security Pro-Tip</h3>
              <p className="text-sm text-indigo-700/80 leading-relaxed">
                Use a password manager to store unique, complex passwords for every account. 
                A strong password should be at least 12 characters long and include a mix of character types.
              </p>
            </div>
          </motion.section>
        </main>

        <footer className="mt-16 text-center text-slate-400 text-xs">
          <p>© {new Date().getFullYear()} Fortress Pass • Secure & Private</p>
        </footer>
      </div>
    </div>
  );
}
