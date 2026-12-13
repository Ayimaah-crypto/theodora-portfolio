import React, { useState } from 'react';
import { Mail, Copy, Check, Send, AlertCircle } from 'lucide-react';

const CONTACT_EMAIL = 'theodoraasaregh@gmail.com'; // Replace with your real email
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mzzgqvkw'; // Paste your Formspree link here

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    focus: 'Short-Form (TikTok / Reels / Shorts)',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          projectType: formData.focus,
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          focus: 'Short-Form (TikTok / Reels / Shorts)',
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer id="contact" className="bg-[#0B0D12] pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 rounded-3xl border border-white/10 bg-[#121620] p-7 sm:p-10 lg:grid-cols-12">
          {/* Left Pitch & Quick Actions */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for Remote Editing Roles</span>
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white">
              Let’s Turn Raw Footage Into Content That Connects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">
              Looking for a reliable editor for daily TikToks &amp; Reels, YouTube Shorts, or
              full-length videos? Send a note or copy my email directly.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF6B4A] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#ff5733] sm:text-sm"
              >
                <Mail className="h-4 w-4" />
                <span>Email Theodora</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-gray-200 transition hover:border-white/30 hover:text-white sm:text-sm"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Formspree Inquiry Form */}
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-8 text-center">
                <Check className="h-10 w-10 text-emerald-400" />
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  Message Sent!
                </h3>
                <p className="mt-2 max-w-md text-sm text-gray-300">
                  Thanks for reaching out—your inquiry has been delivered to Theodora’s inbox.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Johnson"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#FF6B4A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#FF6B4A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300">Project Type</label>
                  <select
                    name="projectType"
                    value={formData.focus}
                    onChange={(e) => setFormData({ ...formData, focus: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-2.5 text-sm text-white focus:border-[#FF6B4A] focus:outline-none"
                  >
                    <option>Short-Form (TikTok / Reels / Shorts)</option>
                    <option>Full-Length Video Editing</option>
                    <option>Both Short-Form &amp; Full-Length</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300">
                    Tell Me About Your Content
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your posting cadence, footage style, or turnaround goals..."
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0B0D12] px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-[#FF6B4A] focus:outline-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>
                      Something went wrong sending your message. Please try again or email directly.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B4A] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#FF6B4A]/20 transition hover:bg-[#ff5733] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Theodora. Built with React &amp; Tailwind CSS.</p>
          <p>Short-Form • Full-Length Video Editing</p>
        </div>
      </div>
    </footer>
  );
}
