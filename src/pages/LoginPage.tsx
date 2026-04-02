import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (name: string, email: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(name.trim() || 'Admin', email.trim() || 'guest@finflow.app');
  };

  return (
    <main className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#07163e] via-[#0a1f57] to-[#0f2a73]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12)_0%,transparent_36%),radial-gradient(circle_at_85%_30%,rgba(255,255,255,0.09)_0%,transparent_30%)]" />

      <div className="relative z-10 min-h-screen flex items-center justify-center lg:justify-end px-4 sm:px-8 lg:pr-20 xl:pr-28 py-8">
        <section className="w-full max-w-md lg:max-w-[430px] rounded-[28px] border border-cyan-200/25 bg-[#1ef4ff]/90 shadow-[0_18px_45px_rgba(0,0,0,0.45)] p-7 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <img
              src="/finflow-logo.png"
              alt="Finflow logo"
              className="w-12 h-12 rounded-xl object-cover border border-black/10 bg-white"
            />
            <div>
              <p className="font-script text-4xl text-[#082152] leading-none">finflow</p>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#09336f]/80">online</p>
            </div>
          </div>

          <h2 className="text-[#07285f] text-3xl sm:text-4xl font-bold tracking-tight text-center mb-6">
            LOGIN
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-sm font-semibold text-[#08255a] mb-1.5">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
                className="w-full rounded-full border border-[#6befff] bg-white/95 px-4 py-2.5 text-sm text-[#12305f] placeholder:text-[#6a7ea8] focus:outline-none focus:ring-2 focus:ring-[#0c3f91]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#08255a] mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="w-full rounded-full border border-[#6befff] bg-white/95 px-4 py-2.5 text-sm text-[#12305f] placeholder:text-[#6a7ea8] focus:outline-none focus:ring-2 focus:ring-[#0c3f91]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#08255a] mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-full border border-[#6befff] bg-white/95 px-4 py-2.5 text-sm text-[#12305f] placeholder:text-[#6a7ea8] focus:outline-none focus:ring-2 focus:ring-[#0c3f91]"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 rounded-full bg-[#062a68] hover:bg-[#041f4d] text-white py-2.5 text-sm font-semibold transition-colors"
            >
              LOGIN
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default LoginPage;
