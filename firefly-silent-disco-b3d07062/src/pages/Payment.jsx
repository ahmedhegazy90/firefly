import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { CheckCircle, Loader2, CreditCard } from 'lucide-react';

export default function Payment() {
  const [registration, setRegistration] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  useEffect(() => {
    const fetchRegistration = async () => {
      const params = new URLSearchParams(window.location.search);
      const registrationId = params.get('registration_id');
      
      if (registrationId) {
        const reg = await base44.entities.Registration.filter({ id: registrationId });
        if (reg.length > 0) {
          setRegistration(reg[0]);
        }
      }
      setIsLoading(false);
    };
    fetchRegistration();
  }, []);

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update registration status
    await base44.entities.Registration.update(registration.id, {
      payment_status: 'paid'
    });

    // Send confirmation email
    await base44.integrations.Core.SendEmail({
      to: registration.email,
      subject: 'Payment Confirmed - Firefly Event',
      body: `Hi ${registration.full_name},

Your payment has been confirmed! 

Event Details:
- Date: Saturday, January 10, 2026
- Time: 5:00 PM - 8:00 PM
- Location: [Secret location will be revealed closer to the event]
- Tickets: ${registration.number_of_tickets}
- Amount Paid: ${registration.total_amount} AED

We'll send you the exact location 24 hours before the event.

See you at Firefly!

The Firefly Team`
    });

    setIsProcessing(false);
    setPaymentComplete(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-400 animate-spin" />
      </div>
    );
  }

  if (!registration) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-light text-white mb-4">Registration Not Found</h2>
          <p className="text-slate-400">Please check your email for the payment link.</p>
        </div>
      </div>
    );
  }

  if (paymentComplete) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h2 className="text-3xl font-light text-white mb-4">Payment Successful!</h2>
          <p className="text-slate-400 font-light mb-8">
            You're all set for Firefly. Check your email for confirmation and event details.
          </p>
          <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800">
            <p className="text-slate-400 text-sm mb-2">Amount Paid</p>
            <p className="text-amber-400 text-3xl font-light">{registration.total_amount} AED</p>
            <p className="text-slate-500 text-sm mt-2">
              {registration.number_of_tickets} ticket{registration.number_of_tickets > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light text-white mb-4">Complete Payment</h1>
          <p className="text-slate-400">Secure your spot at Firefly</p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 mb-8">
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-slate-400">
              <span>Name</span>
              <span className="text-white">{registration.full_name}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Email</span>
              <span className="text-white">{registration.email}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Tickets</span>
              <span className="text-white">{registration.number_of_tickets}</span>
            </div>
            <div className="h-px bg-slate-800 my-4" />
            <div className="flex justify-between text-lg">
              <span className="text-slate-300">Total</span>
              <span className="text-amber-400 font-light text-2xl">{registration.total_amount} AED</span>
            </div>
          </div>

          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full py-6 text-lg bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-medium rounded-xl transition-all duration-300"
          >
            {isProcessing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <CreditCard className="w-5 h-5 mr-2" />
                Pay {registration.total_amount} AED
              </>
            )}
          </Button>

          <p className="text-center text-slate-500 text-sm mt-4">
            This is a demo payment page. Replace with actual payment processor.
          </p>
        </div>
      </div>
    </div>
  );
}