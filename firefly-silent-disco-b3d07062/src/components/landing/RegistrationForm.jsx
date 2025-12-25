import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle, Loader2, Minus, Plus, Ticket } from 'lucide-react';

const TICKET_PRICE = 50;

export default function RegistrationForm({ formRef }) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    number_of_tickets: 1,
    dietary_restrictions: '',
    how_heard: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const totalAmount = formData.number_of_tickets * TICKET_PRICE;

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const adjustTickets = (delta) => {
    const newValue = Math.max(1, Math.min(10, formData.number_of_tickets + delta));
    handleChange('number_of_tickets', newValue);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const registration = await base44.entities.Registration.create({
      ...formData,
      total_amount: totalAmount,
      payment_status: 'pending',
    });

    await base44.integrations.Core.SendEmail({
      to: formData.email,
      subject: 'Welcome to Firefly - Complete Your Registration',
      body: `Hi ${formData.full_name},

Thank you for registering for Firefly!

Event Details:
- Date: Saturday, January 10, 2026
- Time: 5:00 PM - 8:00 PM
- Tickets: ${formData.number_of_tickets}
- Total: ${totalAmount} AED

Please complete your payment to secure your spot:
${window.location.origin}/Payment?registration_id=${registration.id}

Looking forward to seeing you there!

The Firefly Team`
    });

    window.location.href = `/Payment?registration_id=${registration.id}`;
  };

  if (isSuccess) {
    return (
      <section ref={formRef} className="py-32 px-6 bg-slate-950 relative">
        <div className="max-w-xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h3 className="text-3xl font-light text-white mb-4">You're on the list!</h3>
            <p className="text-slate-400 font-light mb-6">
              We've received your registration. You'll receive an email with payment instructions 
              and the secret location details shortly.
            </p>
            <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800">
              <p className="text-amber-400 text-2xl font-light">{totalAmount} AED</p>
              <p className="text-slate-500 text-sm mt-1">
                {formData.number_of_tickets} ticket{formData.number_of_tickets > 1 ? 's' : ''} reserved
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section ref={formRef} className="py-32 px-6 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-amber-900/5 via-transparent to-transparent" />
      
      <div className="max-w-2xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extralight text-white mb-4">
            Reserve Your Spot
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-6" />
          <p className="text-slate-400 font-light mb-2">
            Saturday, January 10, 2026 • 5:00 PM - 8:00 PM
          </p>
          <p className="text-slate-400 font-light">
            Limited spots available. Secure your place at Firefly.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Ticket Selection */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Ticket className="w-5 h-5 text-amber-400" />
                <span className="text-white font-light">Admission Ticket</span>
              </div>
              <span className="text-slate-400">{TICKET_PRICE} AED each</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => adjustTickets(-1)}
                  className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-amber-500 hover:text-amber-400 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-2xl font-light text-white w-8 text-center">
                  {formData.number_of_tickets}
                </span>
                <button
                  type="button"
                  onClick={() => adjustTickets(1)}
                  className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-400 hover:border-amber-500 hover:text-amber-400 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="text-right">
                <p className="text-3xl font-light text-amber-400">{totalAmount} AED</p>
                <p className="text-slate-500 text-sm">Total</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="full_name" className="text-slate-300 font-light">Full Name *</Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) => handleChange('full_name', e.target.value)}
                  required
                  className="bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-500 focus:ring-amber-500/20"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300 font-light">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  required
                  className="bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-500 focus:ring-amber-500/20"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-slate-300 font-light">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="bg-slate-900/50 border-slate-800 text-white placeholder:text-slate-600 focus:border-amber-500 focus:ring-amber-500/20"
                placeholder="For day-of updates"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="how_heard" className="text-slate-300 font-light">How did you hear about us?</Label>
              <Select value={formData.how_heard} onValueChange={(v) => handleChange('how_heard', v)}>
                <SelectTrigger className="bg-slate-900/50 border-slate-800 text-white focus:ring-amber-500/20">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="friend">Friend or Word of Mouth</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="eventbrite">Eventbrite</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-6 text-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-medium rounded-xl transition-all duration-300"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              `Complete Registration — ${totalAmount} AED`
            )}
          </Button>

          <p className="text-center text-slate-500 text-sm font-light">
            You'll receive payment instructions via email after registration.
          </p>
        </motion.form>
      </div>
    </section>
  );
}