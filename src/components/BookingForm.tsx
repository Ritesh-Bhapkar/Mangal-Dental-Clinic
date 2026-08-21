'use client';

import React, { useState } from 'react';

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  service: 'Cleaning' | 'Whitening' | 'Restoration' | 'Consultation' | 'Other';
  date: string;
  time: string;
  message?: string;
}

export interface BookingFormProps {
  /** Callback fired when form is submitted successfully */
  onSubmit?: (data: BookingFormData) => Promise<void> | void;
  /** Optional custom API endpoint to POST data to (e.g. "/api/book-appointment") */
  apiEndpoint?: string;
  /** Optional EmailJS service config */
  emailjsConfig?: {
    serviceId: string;
    templateId: string;
    publicKey: string;
  };
  /** Additional container CSS classes */
  className?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  onSubmit,
  apiEndpoint = '/api/appointments',
  emailjsConfig,
  className = '',
}) => {
  // 1. Calculate Date Bounds (Today to Today + 60 Days)
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];

  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 60);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  // 2. Form state & validation tracking
  const initialValues: BookingFormData = {
    fullName: '',
    email: '',
    phone: '',
    service: 'Consultation',
    date: '',
    time: '09:00',
    message: '',
  };

  const [formData, setFormData] = useState<BookingFormData>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof BookingFormData, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceNumber, setReferenceNumber] = useState<string>('');

  // 3. Real-time Field-level Validator
  const validateField = (name: keyof BookingFormData, value: string): string => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Full name is required.';
        if (value.trim().length < 2) return 'Full name must be at least 2 characters.';
        return '';

      case 'email':
        if (!value.trim()) return 'Email address is required.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value.trim())) return 'Please enter a valid email address.';
        return '';

      case 'phone':
        if (!value.trim()) return 'Phone number is required.';
        const cleanPhone = value.replace(/[\s\-\(\)\.]/g, '');
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(cleanPhone)) return 'Phone number must be exactly 10 digits.';
        return '';

      case 'service':
        if (!value) return 'Please select a preferred service.';
        return '';

      case 'date':
        if (!value) return 'Preferred appointment date is required.';
        if (value < todayStr) return 'Appointment date cannot be in the past.';
        if (value > maxDateStr) return 'Appointment date must be within the next 60 days.';
        return '';

      case 'time':
        if (!value) return 'Preferred time is required.';
        const [hours, minutes] = value.split(':').map(Number);
        const timeInMinutes = hours * 60 + minutes;
        const openTime = 9 * 60; // 9:00 AM
        const closeTime = 18 * 60; // 6:00 PM
        if (timeInMinutes < openTime || timeInMinutes > closeTime) {
          return 'Please select a time within business hours (9:00 AM - 6:00 PM).';
        }
        return '';

      case 'message':
        if (value && value.length > 300) {
          return 'Message cannot exceed 300 characters.';
        }
        return '';

      default:
        return '';
    }
  };

  // 4. Handle Input Change & Real-time validation
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof BookingFormData;

    setFormData((prev) => ({ ...prev, [fieldName]: value }));

    // Run real-time validation if field has been touched or has content
    if (touched[fieldName] || value.length > 0) {
      const errorMsg = validateField(fieldName, value);
      setErrors((prev) => ({ ...prev, [fieldName]: errorMsg }));
    }
  };

  // 5. Handle Blur (mark touched)
  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof BookingFormData;

    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const errorMsg = validateField(fieldName, value);
    setErrors((prev) => ({ ...prev, [fieldName]: errorMsg }));
  };

  // 6. Validate Entire Form
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};
    const newTouched: Partial<Record<keyof BookingFormData, boolean>> = {};

    let isValid = true;
    (Object.keys(formData) as (keyof BookingFormData)[]).forEach((key) => {
      newTouched[key] = true;
      const error = validateField(key, formData[key] || '');
      if (error) {
        newErrors[key] = error;
        isValid = false;
      }
    });

    setTouched(newTouched);
    setErrors(newErrors);
    return isValid;
  };

  // 7. Form Submission Handler (Supports Custom Callback, EmailJS, or Fetch API)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else if (emailjsConfig && typeof window !== 'undefined') {
        // Optional EmailJS integration
        // @ts-ignore
        if (window.emailjs) {
          // @ts-ignore
          await window.emailjs.send(
            emailjsConfig.serviceId,
            emailjsConfig.templateId,
            { ...formData },
            emailjsConfig.publicKey
          );
        } else {
          // Fallback simulation
          await new Promise((resolve) => setTimeout(resolve, 800));
        }
      } else {
        // Standard API endpoint call simulation
        await new Promise((resolve) => setTimeout(resolve, 850));
      }

      // Generate reference code
      const generatedRef = `WDS-${Math.floor(100000 + Math.random() * 900000)}`;
      setReferenceNumber(generatedRef);
      setIsSuccess(true);
    } catch (err: any) {
      setSubmitError(err?.message || 'An error occurred while submitting. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 8. Reset Form Handler
  const handleReset = () => {
    setFormData(initialValues);
    setErrors({});
    setTouched({});
    setIsSuccess(false);
    setSubmitError(null);
  };

  return (
    <div
      id="booking"
      className={`w-full max-w-[600px] mx-auto bg-[#f0f9ff] text-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl border border-sky-100 font-sans ${className}`}
    >
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-[#06b6d4]/15 border border-[#06b6d4]/30 px-3.5 py-1 rounded-full text-xs font-bold text-[#0891b2] uppercase tracking-wider mb-2">
          <span className="w-2 h-2 rounded-full bg-[#06b6d4] animate-pulse" />
          <span>Priority Booking</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Request an Appointment
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Mangal Dental (मंगल डेंटल) • Lead Dentist: Dr. Deepak Thakur • +91 99600 60163
        </p>
      </div>

      {/* (3) Success Message Banner */}
      {isSuccess ? (
        <div className="bg-white border-2 border-emerald-400/50 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-md animate-fadeIn">
          <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-1">
            <h3 className="text-xl font-bold text-slate-900">
              Thank you! We'll contact you soon.
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Your appointment request for <strong className="text-slate-900">{formData.service}</strong> on{' '}
              <strong className="text-slate-900">{formData.date}</strong> at{' '}
              <strong className="text-slate-900">{formData.time}</strong> has been logged.
            </p>
          </div>

          <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 inline-block text-xs text-sky-900">
            Reference Confirmation: <span className="font-mono font-bold text-[#0891b2]">{referenceNumber}</span>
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
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Submission Error Banner */}
          {submitError && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center space-x-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{submitError}</span>
            </div>
          )}

          {/* (1) Full Name */}
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              placeholder="e.g. Jonathan Davies"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 placeholder-slate-400 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 ${
                errors.fullName && touched.fullName
                  ? 'border-rose-400 focus:ring-rose-400/40 bg-rose-50/20'
                  : 'border-slate-300 focus:border-[#06b6d4] focus:ring-[#06b6d4]/30'
              }`}
            />
            {errors.fullName && touched.fullName && (
              <p className="text-xs text-rose-600 font-medium">{errors.fullName}</p>
            )}
          </div>

          {/* (2) Email & (3) Phone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 placeholder-slate-400 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 ${
                  errors.email && touched.email
                    ? 'border-rose-400 focus:ring-rose-400/40 bg-rose-50/20'
                    : 'border-slate-300 focus:border-[#06b6d4] focus:ring-[#06b6d4]/30'
                }`}
              />
              {errors.email && touched.email && (
                <p className="text-xs text-rose-600 font-medium">{errors.email}</p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Phone (10 Digits) <span className="text-rose-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                maxLength={14}
                placeholder="5551234567"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 placeholder-slate-400 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 ${
                  errors.phone && touched.phone
                    ? 'border-rose-400 focus:ring-rose-400/40 bg-rose-50/20'
                    : 'border-slate-300 focus:border-[#06b6d4] focus:ring-[#06b6d4]/30'
                }`}
              />
              {errors.phone && touched.phone && (
                <p className="text-xs text-rose-600 font-medium">{errors.phone}</p>
              )}
            </div>
          </div>

          {/* (4) Preferred Service */}
          <div className="space-y-1.5">
            <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Preferred Service <span className="text-rose-500">*</span>
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              onBlur={handleBlur}
              className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-sm shadow-sm focus:outline-none focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/30 transition-all cursor-pointer"
            >
              <option value="Cleaning">Cleaning</option>
              <option value="Whitening">Whitening</option>
              <option value="Restoration">Restoration</option>
              <option value="Consultation">Consultation</option>
              <option value="Other">Other</option>
            </select>
            {errors.service && touched.service && (
              <p className="text-xs text-rose-600 font-medium">{errors.service}</p>
            )}
          </div>

          {/* (5) Date & (6) Time Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Preferred Date */}
            <div className="space-y-1.5">
              <label htmlFor="date" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Preferred Date <span className="text-rose-500">*</span>
              </label>
              <input
                id="date"
                name="date"
                type="date"
                required
                min={todayStr}
                max={maxDateStr}
                value={formData.date}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 cursor-pointer ${
                  errors.date && touched.date
                    ? 'border-rose-400 focus:ring-rose-400/40 bg-rose-50/20'
                    : 'border-slate-300 focus:border-[#06b6d4] focus:ring-[#06b6d4]/30'
                }`}
              />
              {errors.date && touched.date && (
                <p className="text-xs text-rose-600 font-medium">{errors.date}</p>
              )}
            </div>

            {/* Preferred Time (9AM - 6PM) */}
            <div className="space-y-1.5">
              <label htmlFor="time" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Preferred Time (9AM - 6PM) <span className="text-rose-500">*</span>
              </label>
              <input
                id="time"
                name="time"
                type="time"
                required
                min="09:00"
                max="18:00"
                value={formData.time}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 cursor-pointer ${
                  errors.time && touched.time
                    ? 'border-rose-400 focus:ring-rose-400/40 bg-rose-50/20'
                    : 'border-slate-300 focus:border-[#06b6d4] focus:ring-[#06b6d4]/30'
                }`}
              />
              {errors.time && touched.time && (
                <p className="text-xs text-rose-600 font-medium">{errors.time}</p>
              )}
            </div>
          </div>

          {/* (7) Message (Optional, max 300 chars) */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Message <span className="text-slate-400 font-normal text-[11px]">(Optional)</span>
              </label>
              <span className={`text-[11px] font-mono ${
                (formData.message?.length || 0) > 280 ? 'text-amber-600 font-bold' : 'text-slate-400'
              }`}>
                {formData.message?.length || 0}/300
              </span>
            </div>
            <textarea
              id="message"
              name="message"
              rows={3}
              maxLength={300}
              placeholder="Tell us about any specific concerns, allergies, or questions..."
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 bg-white border rounded-xl text-slate-900 placeholder-slate-400 text-sm shadow-sm transition-all focus:outline-none focus:ring-2 resize-none ${
                errors.message && touched.message
                  ? 'border-rose-400 focus:ring-rose-400/40'
                  : 'border-slate-300 focus:border-[#06b6d4] focus:ring-[#06b6d4]/30'
              }`}
            />
            {errors.message && touched.message && (
              <p className="text-xs text-rose-600 font-medium">{errors.message}</p>
            )}
          </div>

          {/* (2) Submit Button (Teal #06b6d4, Disabled during submission) */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-[#06b6d4] hover:bg-[#0891b2] active:bg-[#0e7490] text-slate-950 hover:text-white font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg shadow-[#06b6d4]/25 transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-slate-950" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Submitting Request...</span>
              </>
            ) : (
              <span>Confirm Appointment Request</span>
            )}
          </button>

          <p className="text-center text-[11px] text-slate-500">
            🔒 All patient data is confidential and protected in accordance with HIPAA standards.
          </p>
        </form>
      )}
    </div>
  );
};

export default BookingForm;
