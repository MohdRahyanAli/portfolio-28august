import React, { useState } from 'react';
import { Mail, Phone, Linkedin, MapPin, Copy, Check, Send, Sparkles } from 'lucide-react';
import GlareCard from '../GlareCard';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const email = 'mohdrahyanali07@gmail.com';
  const phone = '9346172059';
  const linkedin = 'https://www.linkedin.com/in/mohd-rahyan-ali-8b0284319';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(`Inquiry from Portfolio: ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="bg-surface rounded-3xl border border-ink/10 p-8 md:p-14 shadow-soft">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono-code text-clay uppercase tracking-widest mb-3">
            <Sparkles className="w-4 h-4 text-honey" />
            <span>08 / Get In Touch</span>
          </div>
          <h2 className="font-serif-display font-bold text-4xl md:text-6xl text-ink">
            Let's build something.
          </h2>
          <p className="text-warmgrey text-lg md:text-xl font-light mt-4">
            Have an idea, project or opportunity? Whether you're a founder, recruiter, event organizer, or tech enthusiast, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Cards: Quick Direct Contact Options (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-cream/70 border border-ink/10 hover:border-honey/60 transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-xs font-mono-code text-clay font-bold">
                  <Mail className="w-4 h-4 text-honey" />
                  <span>EMAIL DIRECTLY</span>
                </div>
                <button
                  onClick={copyEmail}
                  className="flex items-center gap-1.5 text-xs font-mono-code text-warmgrey hover:text-ink transition-colors bg-surface px-3 py-1 rounded-full border border-ink/5"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>
              <a
                href={`mailto:${email}`}
                className="font-serif-display font-bold text-lg md:text-xl text-ink hover:text-honey transition-colors break-all"
              >
                {email}
              </a>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-cream/70 border border-ink/10 hover:border-honey/60 transition-all duration-300">
              <div className="flex items-center gap-2 text-xs font-mono-code text-clay font-bold mb-2">
                <Phone className="w-4 h-4 text-honey" />
                <span>PHONE / WHATSAPP</span>
              </div>
              <a
                href={`tel:+91${phone}`}
                className="font-serif-display font-bold text-xl text-ink hover:text-honey transition-colors"
              >
                +91 {phone}
              </a>
            </div>

            {/* LinkedIn Card */}
            <div className="p-6 rounded-2xl bg-cream/70 border border-ink/10 hover:border-honey/60 transition-all duration-300">
              <div className="flex items-center gap-2 text-xs font-mono-code text-clay font-bold mb-2">
                <Linkedin className="w-4 h-4 text-honey" />
                <span>LINKEDIN PROFILE</span>
              </div>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="font-serif-display font-bold text-lg text-ink hover:text-honey transition-colors flex items-center gap-2 underline"
              >
                linkedin.in/mohd-rahyan-ali
              </a>
            </div>

            {/* Location */}
            <div className="p-6 rounded-2xl bg-cream/30 border border-ink/5 text-xs font-mono-code text-warmgrey flex items-center gap-2">
              <MapPin className="w-4 h-4 text-clay shrink-0" />
              <span>Hyderabad, Telangana, India</span>
            </div>

          </div>

          {/* Right Column: Direct Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <GlareCard className="bg-cream/50 rounded-2xl border border-ink/10 p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono-code uppercase text-clay font-bold mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-surface border border-ink/10 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-warmgrey/50 focus:outline-none focus:border-honey transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code uppercase text-clay font-bold mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-surface border border-ink/10 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-warmgrey/50 focus:outline-none focus:border-honey transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code uppercase text-clay font-bold mb-1">
                    Message / Proposal
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, event, or opportunity..."
                    className="w-full bg-surface border border-ink/10 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-warmgrey/50 focus:outline-none focus:border-honey transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-ink text-cream hover:bg-honey hover:text-ink font-mono-code font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-soft transition-all duration-300"
                >
                  <Send className="w-4 h-4" />
                  <span>{sent ? 'Opening Mail Client...' : 'Send Message'}</span>
                </button>
              </form>
            </GlareCard>
          </div>

        </div>

      </div>
    </section>
  );
}
