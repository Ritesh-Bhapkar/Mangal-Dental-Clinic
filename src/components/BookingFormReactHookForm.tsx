'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

export interface BookingFormInputs {
  fullName: string;
  email: string;
  phone: string;
  service: 'Cleaning' | 'Whitening' | 'Restoration' | 'Consultation' | 'Other';
  date: string;
  time: string;
  message?: string;
}

export interface BookingFormRHFProps {
  onSubmit?: (data: BookingFormInputs) => Promise<void> | void;
  apiEndpoint?: string;
  className?: string;
}

export const BookingFormReactHookForm: React.FC<BookingFormRHFProps> = ({
  onSubmit,
  apiEndpoint = '/api/appointments',
  className = '',
}) => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');

  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 60);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormInputs>({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: 'Consultation',
      date: '',
      time: '09:00',
      message: '',
    },
    mode: 'onChange',
  });

  const messageVal = watch('message') || '';

  const onFormSubmit = async (data: BookingFormInputs) => {
    if (onSubmit) {
      await onSubmit(data);
    } else {
      // Simulate submission
      await new Promise((resolve) => setTimeout(resolve, 800));
    }
    setReferenceCode(`WDS-${Math.floor(100000 + Math.random() * 900000)}`);
    setIsSuccess(true);
  };

  const handleReset = () => {
    reset();
    setIsSuccess(false);
  };

  return (
    <div
      className={`w-full max-w-[600px] mx-auto bg-[#f0f9ff] text-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-sky-100 font-sans ${className}`}
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-[#06b6d4]/15 border border-[#06b6d4]/30 px-3.5 py-1 rounded-full text-xs font-bold text-[#0891b2] uppercase tracking-wider mb-2">
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
          <span>Priority Booking</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Request an Appointment
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Mangal Dental (मंगल डेंटल) • Lead Dentist: Dr. Deepak Thakur
        </p>
      </div>

      {isSuccess ? (
        <div className="bg-white border-2 border-emerald-400/50 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-md animate-fadeIn">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900">Thank you! We'll contact you soon.</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Your appointment request has been recorded.
            </p>
          </div>
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 inline-block text-xs text-sky-900">
            Reference: <span className="font-mono font-bold text-[#0891b2]">{referenceCode}</span>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onFormSubmit)} noValidate className="space-y-5">
          {/* (1) Full Name */}
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="e.g. Jonathan Davies"
              {...register('fullName', {
                required: 'Full name is required.',
                minLength: { value: 2, message: 'Full name must be at least 2 characters.' },
              })}
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30"
            />
            {errors.fullName && (
              <p className="text-xs text-rose-600 font-medium">{errors.fullName.message}</p>
            )}
          </div>

          {/* (2) Email & (3) Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                {...register('email', {
                  required: 'Email address is required.',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Please enter a valid email address.',
                  },
                })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30"
              />
              {errors.email && (
                <p className="text-xs text-rose-600 font-medium">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Phone (10 Digits) <span className="text-rose-500">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="5551234567"
                {...register('phone', {
                  required: 'Phone number is required.',
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: 'Phone number must be exactly 10 digits.',
                  },
                })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30"
              />
              {errors.phone && (
                <p className="text-xs text-rose-600 font-medium">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* (4) Service */}
          <div className="space-y-1.5">
            <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Preferred Service <span className="text-rose-500">*</span>
            </label>
            <select
              id="service"
              {...register('service', { required: 'Please select a preferred service.' })}
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30 cursor-pointer"
            >
              <option value="Cleaning">Cleaning</option>
              <option value="Whitening">Whitening</option>
              <option value="Restoration">Restoration</option>
              <option value="Consultation">Consultation</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* (5) Date & (6) Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="date" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Preferred Date <span className="text-rose-500">*</span>
              </label>
              <input
                id="date"
                type="date"
                min={todayStr}
                max={maxDateStr}
                {...register('date', { required: 'Preferred appointment date is required.' })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30 cursor-pointer"
              />
              {errors.date && (
                <p className="text-xs text-rose-600 font-medium">{errors.date.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="time" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Preferred Time (9AM - 6PM) <span className="text-rose-500">*</span>
              </label>
              <input
                id="time"
                type="time"
                min="09:00"
                max="18:00"
                {...register('time', {
                  required: 'Preferred time is required.',
                  validate: (v) => {
                    const [h, m] = v.split(':').map(Number);
                    const totalM = h * 60 + m;
                    return (
                      (totalM >= 9 * 60 && totalM <= 18 * 60) ||
                      'Time must be between 9:00 AM and 6:00 PM.'
                    );
                  },
                })}
                className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30 cursor-pointer"
              />
              {errors.time && (
                <p className="text-xs text-rose-600 font-medium">{errors.time.message}</p>
              )}
            </div>
          </div>

          {/* (7) Message */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Message <span className="text-slate-400 font-normal text-[11px]">(Optional)</span>
              </label>
              <span className="text-[11px] font-mono text-slate-400">
                {messageVal.length}/300
              </span>
            </div>
            <textarea
              id="message"
              rows={3}
              maxLength={300}
              placeholder="Any specific requests or questions..."
              {...register('message', {
                maxLength: { value: 300, message: 'Message cannot exceed 300 characters.' },
              })}
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30 resize-none"
            />
          </div>

          {/* Submit Button (Teal #06b6d4) */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-[#06b6d4] hover:bg-[#0891b2] text-slate-950 hover:text-white font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-[#06b6d4]/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <span>Submitting Request...</span>
            ) : (
              <span>Confirm Appointment Request</span>
            )}
          </button>
        </form>
      )}
    </div>
  );
};

export default BookingFormReactHookForm;
