import React, { useState } from 'react';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://formsubmit.co/ajax/mankar2045@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left info */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-3">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100 mb-5">
              Let&apos;s build something solid.
            </h2>
            <p className="text-sm sm:text-[15px] leading-7 text-zinc-400 mb-10">
              Open to software engineering internships, full-stack roles, and select freelance
              builds. Fastest response via email.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:mankar2045@gmail.com"
                className="flex items-center gap-3 text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <FiMail className="w-4 h-4 text-zinc-500" />
                <span>mankar2045@gmail.com</span>
              </a>
              <a
                href="tel:+917506501998"
                className="flex items-center gap-3 text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <FiPhone className="w-4 h-4 text-zinc-500" />
                <span>+91 75065 01998</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-zinc-400">
                <FiMapPin className="w-4 h-4 text-zinc-500" />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-10 pt-8 border-t border-zinc-800/80">
            <a
              href="https://github.com/MayureshMankar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-lg px-4 py-2 transition-colors"
            >
              <FiGithub className="w-4 h-4" />
              GitHub
              <FiArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>
            <a
              href="https://linkedin.com/in/mankarmayuresh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-lg px-4 py-2 transition-colors"
            >
              <FiLinkedin className="w-4 h-4" />
              LinkedIn
              <FiArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
            </a>
          </div>
        </div>

        {/* Right form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-7 sm:p-9 rounded-2xl border border-zinc-800/80 bg-[#111113] space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              value={formData.subject}
              onChange={handleChange}
              placeholder="Role, collaboration, or project inquiry"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me briefly what you're working on..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090b] border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 resize-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center justify-center text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-white disabled:bg-zinc-700 disabled:text-zinc-400 rounded-lg px-6 py-2.5 transition-colors"
            >
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="text-sm text-emerald-400">Message sent. I&apos;ll reply soon.</p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-400">Failed to send. Please email me directly.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
