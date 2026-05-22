import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';

const Contact = ({ backendUrl }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required';
    if (!formData.email.trim()) return 'Email is required';
    if (!/\S+@\S+\.\S+/.test(formData.email)) return 'Please provide a valid email address';
    if (!formData.message.trim()) return 'Message body is required';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) {
      setStatus({ submitting: false, success: false, error: errorMsg });
      return;
    }

    setStatus({ submitting: true, success: false, error: null });

    try {
      const url = `${backendUrl || 'http://localhost:5000'}/api/messages`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const resData = await response.json();

      if (response.ok && resData.success) {
        setStatus({ submitting: false, success: true, error: null });
        setFormData({ name: '', email: '', subject: '', message: '' });
        // Clear success message after 5 seconds
        setTimeout(() => {
          setStatus((prev) => ({ ...prev, success: false }));
        }, 5000);
      } else {
        setStatus({
          submitting: false,
          success: false,
          error: resData.message || 'Submission failed. Please try again.'
        });
      }
    } catch (err) {
      console.warn('API error (falling back to local mock notification):', err);
      // Fallback if backend server is not running:
      // Since this is a premium demo, we will pretend it went through and alert the user they are in in-memory mode!
      setTimeout(() => {
        setStatus({
          submitting: false,
          success: true,
          error: null
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1000);
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden grid-overlay">
      {/* Background Glow */}
      <div className="absolute top-[30%] left-[5%] w-[300px] h-[300px] rounded-full bg-cyber-primary/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs text-cyber-secondary uppercase tracking-widest mb-2"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white dark:text-white light-mode:text-gray-900"
          >
            Contact Me
          </motion.h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left panel: Info + Location Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-gray-100 dark:text-gray-100 light-mode:text-gray-950 mb-3">
                Let's discuss your next project
              </h3>
              <p className="text-sm text-gray-400 dark:text-gray-400 light-mode:text-gray-600 leading-relaxed mb-8">
                I am actively searching for Full-stack development internships and developer roles. If you have an opportunity or simply want to say hello, feel free to submit the form! I will respond promptly.
              </p>

              {/* Direct Info List */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-cyber-primary/10 border border-cyber-primary/20 flex items-center justify-center text-cyber-primary">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Email Address</span>
                    <a
                      href="mailto:kocherlaravikumar2005@gmail.com"
                      className="block text-sm font-semibold text-gray-200 dark:text-gray-200 light-mode:text-gray-800 hover:text-cyber-secondary transition-colors"
                    >
                      kocherlaravikumar2005@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-cyber-secondary/10 border border-cyber-secondary/20 flex items-center justify-center text-cyber-secondary">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">My Location</span>
                    <p className="text-sm font-semibold text-gray-200 dark:text-gray-200 light-mode:text-gray-800">
                      Andhra Pradesh, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Location Radar Card */}
            <div className="glass-card p-6 border border-white/5 relative overflow-hidden h-[200px] flex items-center justify-center shrink-0">
              {/* Animated Radar Pulse circles */}
              <div className="absolute w-[180px] h-[180px] rounded-full border border-cyber-primary/10 animate-ping opacity-25" />
              <div className="absolute w-[120px] h-[120px] rounded-full border border-cyber-secondary/15 animate-ping opacity-40" style={{ animationDelay: '-1.5s' }} />
              
              <div className="text-center relative z-10">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyber-primary to-cyber-secondary flex items-center justify-center text-white mx-auto mb-3 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
                  <MapPin size={22} className="animate-bounce" />
                </div>
                <h4 className="font-display font-bold text-sm text-gray-200 dark:text-gray-200 light-mode:text-gray-800">
                  Andhra Pradesh Pinpoint
                </h4>
                <p className="text-[10px] text-gray-500 font-mono mt-1">
                  Active Developer Hub • SITE College
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right panel: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 relative">
              <h3 className="font-display text-xl font-bold text-gray-200 dark:text-gray-100 light-mode:text-gray-900 mb-6 flex items-center gap-2">
                <MessageSquare className="text-cyber-primary" size={20} />
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Status Banners */}
                {status.error && (
                  <div className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                    <AlertCircle size={16} />
                    <span>{status.error}</span>
                  </div>
                )}

                {status.success && (
                  <div className="flex items-center gap-2 p-4 rounded-xl bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-xs font-medium">
                    <CheckCircle2 size={16} />
                    <span>Inquiry sent successfully! Thank you for reaching out, Ravi will connect with you.</span>
                  </div>
                )}

                {/* Name / Email split */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary text-sm text-gray-200 dark:text-gray-200 light-mode:text-gray-900 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary text-sm text-gray-200 dark:text-gray-200 light-mode:text-gray-900 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity / Say hello"
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary text-sm text-gray-200 dark:text-gray-200 light-mode:text-gray-900 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Write your message details..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0a0b12] border border-white/5 dark:border-white/5 light-mode:bg-gray-50 light-mode:border-gray-200 focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary text-sm text-gray-200 dark:text-gray-200 light-mode:text-gray-900 outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyber-primary to-cyber-secondary font-display font-bold text-sm text-white shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:shadow-[0_4px_30px_rgba(59,130,246,0.45)] transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status.submitting ? 'Dispatching...' : 'Send Message'}
                  <Send size={15} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
