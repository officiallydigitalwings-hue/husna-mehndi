import React, { useState } from 'react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../../config/business';
import { SERVICES } from '../../data/services';
import { WhatsAppIcon, HennaVineDivider } from '../common/DecorativeMotifs';
import { Send, CheckCircle2, AlertCircle, Eye, EyeOff, Calendar, MapPin, User, Phone, Sparkles } from 'lucide-react';

export const EnquiryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    location: '',
    service: 'Bridal Mehndi',
    details: '',
  });

  const [errors, setErrors] = useState({});
  const [showPreview, setShowPreview] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Minimum date set to today
  const todayString = new Date().toISOString().split('T')[0];

  const serviceOptions = [
    ...SERVICES.map((s) => s.title),
    'Party and Festival Mehndi',
    'Custom Mehndi Design',
    'Other / Bespoke Celebration',
  ];

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your contact number';
    } else if (!/^[0-9+\s\-()]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.date) {
      newErrors.date = 'Please select your celebration date';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Please share the event city or venue location';
    }

    if (!formData.service) {
      newErrors.service = 'Please select the required mehndi service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      // Focus first erroneous input if possible
      return;
    }

    setIsSubmitting(true);

    // Build formatted WhatsApp message URL
    const whatsappUrl = buildWhatsAppUrl(formData);

    // Provide a brief tactile confirmation before redirecting
    setTimeout(() => {
      setIsSubmitting(false);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  // Preview message text
  const previewMessage = `Hello Husna Mehndi Art!\n\nI would like to enquire about your mehndi services.\n\nName: ${
    formData.name || '[Your Name]'
  }\nPhone: ${formData.phone || '[Your Phone]'}\nEvent Date: ${
    formData.date || '[Select Date]'
  }\nEvent Location: ${formData.location || '[City / Venue]'}\nRequired Service: ${
    formData.service || '[Selected Service]'
  }\nAdditional Requirements: ${formData.details ? formData.details : 'None'}\n\nPlease share more information about availability and booking.\n\nThank you!`;

  return (
    <div className="bg-[#FAF6EE] p-6 sm:p-8 md:p-10 rounded-lg border-2 border-[#B69A65]/30 shadow-xl relative overflow-hidden">
      {/* Top subtle badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#B69A65]/20">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
          <span className="text-xs uppercase tracking-wider font-semibold text-[#263D2C]">
            Direct WhatsApp Enquiry System
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowPreview(!showPreview)}
          className="inline-flex items-center gap-1.5 text-xs text-[#8F7546] hover:text-[#263D2C] transition-colors font-medium"
        >
          {showPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{showPreview ? 'Hide Message Preview' : 'Preview Message'}</span>
        </button>
      </div>

      {/* Optional Live Message Preview Box */}
      {showPreview && (
        <div className="mb-6 p-4 rounded-md bg-[#F1E8D9] border border-[#B69A65]/40 text-xs font-mono text-[#292821] whitespace-pre-line leading-relaxed animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#B69A65]/30">
            <span className="font-sans font-semibold text-[#263D2C]">
              What will be sent to WhatsApp:
            </span>
            <span className="text-[10px] text-[#8F7546]">No backend storage</span>
          </div>
          {previewMessage}
        </div>
      )}

      {/* The Enquiry Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="block text-xs uppercase tracking-wider font-semibold text-[#292821] mb-2">
              Full Name <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8F7546]">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Ayesha Sharma"
                className={`w-full pl-10 pr-4 py-3 rounded-md bg-[#FAF6EE] border text-sm text-[#292821] placeholder-[#686458]/60 focus:outline-none focus:ring-2 transition-all ${
                  errors.name
                    ? 'border-red-500 focus:ring-red-400'
                    : 'border-[#B69A65]/40 focus:border-[#263D2C] focus:ring-[#B69A65]/30'
                }`}
                required
              />
            </div>
            {errors.name && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phone" className="block text-xs uppercase tracking-wider font-semibold text-[#292821] mb-2">
              Phone Number <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8F7546]">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +91 73043 07064"
                className={`w-full pl-10 pr-4 py-3 rounded-md bg-[#FAF6EE] border text-sm text-[#292821] placeholder-[#686458]/60 focus:outline-none focus:ring-2 transition-all ${
                  errors.phone
                    ? 'border-red-500 focus:ring-red-400'
                    : 'border-[#B69A65]/40 focus:border-[#263D2C] focus:ring-[#B69A65]/30'
                }`}
                required
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          {/* Event Date */}
          <div>
            <label htmlFor="date" className="block text-xs uppercase tracking-wider font-semibold text-[#292821] mb-2">
              Event Date <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8F7546]">
                <Calendar className="w-4 h-4" />
              </div>
              <input
                type="date"
                id="date"
                name="date"
                min={todayString}
                value={formData.date}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-3 rounded-md bg-[#FAF6EE] border text-sm text-[#292821] focus:outline-none focus:ring-2 transition-all ${
                  errors.date
                    ? 'border-red-500 focus:ring-red-400'
                    : 'border-[#B69A65]/40 focus:border-[#263D2C] focus:ring-[#B69A65]/30'
                }`}
                required
              />
            </div>
            {errors.date && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.date}</span>
              </p>
            )}
          </div>

          {/* Event Location */}
          <div>
            <label htmlFor="location" className="block text-xs uppercase tracking-wider font-semibold text-[#292821] mb-2">
              Event Location / City <span className="text-red-700">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8F7546]">
                <MapPin className="w-4 h-4" />
              </div>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Bandra, Mumbai or Destination Udaipur"
                className={`w-full pl-10 pr-4 py-3 rounded-md bg-[#FAF6EE] border text-sm text-[#292821] placeholder-[#686458]/60 focus:outline-none focus:ring-2 transition-all ${
                  errors.location
                    ? 'border-red-500 focus:ring-red-400'
                    : 'border-[#B69A65]/40 focus:border-[#263D2C] focus:ring-[#B69A65]/30'
                }`}
                required
              />
            </div>
            {errors.location && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.location}</span>
              </p>
            )}
          </div>
        </div>

        {/* Required Mehndi Service Selection */}
        <div>
          <label htmlFor="service" className="block text-xs uppercase tracking-wider font-semibold text-[#292821] mb-2">
            Required Mehndi Service <span className="text-red-700">*</span>
          </label>
          <div className="relative">
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-md bg-[#FAF6EE] border text-sm text-[#292821] focus:outline-none focus:ring-2 transition-all ${
                errors.service
                  ? 'border-red-500 focus:ring-red-400'
                  : 'border-[#B69A65]/40 focus:border-[#263D2C] focus:ring-[#B69A65]/30'
              }`}
              required
            >
              {serviceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          {errors.service && (
            <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.service}</span>
            </p>
          )}
        </div>

        {/* Additional Requirements / Message */}
        <div>
          <label htmlFor="details" className="block text-xs uppercase tracking-wider font-semibold text-[#292821] mb-2">
            Additional Requirements or Notes <span className="text-xs text-[#686458] font-normal tracking-normal">(Optional)</span>
          </label>
          <textarea
            id="details"
            name="details"
            rows={4}
            value={formData.details}
            onChange={handleChange}
            placeholder="Tell us about your preferred style (e.g. elbow-length bridal, customized couple initials, number of family members attending, or start timing preferences)..."
            className="w-full px-4 py-3 rounded-md bg-[#FAF6EE] border border-[#B69A65]/40 text-sm text-[#292821] placeholder-[#686458]/60 focus:outline-none focus:ring-2 focus:border-[#263D2C] focus:ring-[#B69A65]/30 transition-all"
          />
        </div>

        {/* Informative Note about WhatsApp Redirection */}
        <div className="p-3.5 rounded-md bg-[#F1E8D9]/70 border border-[#B69A65]/30 flex items-start gap-3 text-xs text-[#686458]">
          <CheckCircle2 className="w-4 h-4 text-[#263D2C] shrink-0 mt-0.5" />
          <p>
            When you tap <strong>Submit &amp; Open WhatsApp</strong>, your details will be cleanly prepared and forwarded directly into a WhatsApp chat with Husna Mehndi Art. No private data is saved on our server.
          </p>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-full bg-[#263D2C] hover:bg-[#18291F] text-[#FAF6EE] font-semibold text-sm uppercase tracking-wider border border-[#B69A65] shadow-lg hover:shadow-xl active:scale-[0.99] transition-all duration-300 disabled:opacity-75 cursor-pointer"
          >
            <WhatsAppIcon className="w-5 h-5 text-[#D8C294]" />
            <span>{isSubmitting ? 'Preparing WhatsApp...' : 'Submit & Open WhatsApp Enquiry'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
