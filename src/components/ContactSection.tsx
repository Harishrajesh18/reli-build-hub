import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Download, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { z } from 'zod';
import { PROFILE } from '@/content';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Split } from '@/lib/motion';

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address')
    .max(255, 'Email must be less than 255 characters'),
  message: z
    .string()
    .trim()
    .min(1, 'Message is required')
    .max(1000, 'Message must be less than 1000 characters'),
});

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const contactCards = [
    {
      icon: Mail,
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: PROFILE.phone,
      href: PROFILE.phoneHref,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'harish-r-999062bb',
      href: PROFILE.linkedin,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: PROFILE.handle,
      href: PROFILE.github,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setStatusMessage('');

    const validation = contactSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: { name?: string; email?: string; message?: string } = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof typeof fieldErrors] = err.message;
        }
      });
      setErrors(fieldErrors);
      setStatusMessage('Please fix the highlighted fields before sending.');
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(
        'service_mulk5ua',
        'template_3mtngek',
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          message: formData.message.trim(),
          to_name: PROFILE.name,
          to_email: PROFILE.email,
          reply_to: formData.email.trim(),
        },
        't3klhdgHJ2gVLRkfB'
      );

      toast({
        title: 'Message sent!',
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setStatusMessage('Message sent successfully.');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      toast({
        title: 'Failed to send message',
        description: `Please email me directly at ${PROFILE.email}.`,
        variant: 'destructive',
      });
      setStatusMessage(`Could not send via form. Please email ${PROFILE.email} directly.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 md:py-28 section-rule blueprint-grid"
    >
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--page-line)] pb-4">
          <span className="section-kicker">06 / Contact</span>
          <span className="font-mono text-xs text-muted-foreground">
            Direct Channels &amp; Resume
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start" data-reveal="">
          {/* Left: Direct Channels & Resume */}
          <div className="lg:col-span-5 space-y-6">
            <Split
              text="Ready to discuss AWS Cloud & DevOps roles."
              as="h2"
              className="text-3xl md:text-4xl font-bold leading-[1.08] text-foreground"
            />
            <p className="text-sm md:text-base text-[var(--fg-2)] leading-relaxed">
              Reach out directly via email, phone, or LinkedIn, or send a note using the form.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {contactCards.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="blueprint-panel p-4 flex items-center gap-3.5 hover:border-[var(--page-accent)] transition-colors group"
                >
                  <div className="w-9 h-9 rounded border border-[var(--page-line)] bg-[var(--bg)] flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-[var(--page-accent)]" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-xs text-muted-foreground">{item.label}</div>
                    <div className="text-sm font-medium text-foreground truncate group-hover:text-[var(--page-accent)] transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}

              <div className="blueprint-panel p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded border border-[var(--page-line)] bg-[var(--bg)] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[var(--page-accent)]" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-muted-foreground">Location</div>
                    <div className="text-sm font-medium text-foreground">{PROFILE.location}</div>
                  </div>
                </div>
                <a
                  href={PROFILE.resume}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--page-accent)] text-[#0b0f14] text-xs font-semibold shrink-0 hover:opacity-90"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 blueprint-panel p-6 md:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block font-mono text-xs text-[var(--fg-2)] mb-2">
                  Your Name
                </label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Recruiter or Hiring Manager name"
                  required
                  className={`bg-[#0b0f14] ${errors.name ? 'border-destructive' : ''}`}
                />
                {errors.name && <p className="text-xs text-destructive mt-1.5">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block font-mono text-xs text-[var(--fg-2)] mb-2">
                  Your Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  required
                  className={`bg-[#0b0f14] ${errors.email ? 'border-destructive' : ''}`}
                />
                {errors.email && <p className="text-xs text-destructive mt-1.5">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block font-mono text-xs text-[var(--fg-2)] mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Role details, interview availability, or project scope..."
                  required
                  rows={5}
                  className={`bg-[#0b0f14] ${errors.message ? 'border-destructive' : ''}`}
                />
                {errors.message && (
                  <p className="text-xs text-destructive mt-1.5">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full gap-2 bg-[var(--page-accent)] text-[#0b0f14] hover:opacity-90 font-semibold"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>

              <p
                role="status"
                aria-live="polite"
                className="text-xs font-mono text-muted-foreground min-h-[1.25rem]"
              >
                {statusMessage}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
