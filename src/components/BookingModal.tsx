import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Users, Phone, Mail, User, CheckCircle2, MapPin, MessageSquare } from 'lucide-react';
import { ReservationData, MenuItem } from '../types';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedItems?: { item: MenuItem; count: number }[];
}

const TIME_SLOTS = [
  { value: '12:00', label: '12:00 PM (Lunch)', minutes: 12 * 60 },
  { value: '12:30', label: '12:30 PM (Lunch)', minutes: 12 * 60 + 30 },
  { value: '13:00', label: '01:00 PM (Lunch)', minutes: 13 * 60 },
  { value: '13:30', label: '01:30 PM (Lunch)', minutes: 13 * 60 + 30 },
  { value: '14:00', label: '02:00 PM (Lunch)', minutes: 14 * 60 },
  { value: '14:30', label: '02:30 PM (Lunch)', minutes: 14 * 60 + 30 },
  { value: '15:00', label: '03:00 PM (Afternoon)', minutes: 15 * 60 },
  { value: '19:00', label: '07:00 PM (Dinner)', minutes: 19 * 60 },
  { value: '19:30', label: '07:30 PM (Dinner)', minutes: 19 * 60 + 30 },
  { value: '20:00', label: '08:00 PM (Dinner)', minutes: 20 * 60 },
  { value: '20:30', label: '08:30 PM (Dinner)', minutes: 20 * 60 + 30 },
  { value: '21:00', label: '09:00 PM (Dinner)', minutes: 21 * 60 },
  { value: '21:30', label: '09:30 PM (Late Dinner)', minutes: 21 * 60 + 30 },
  { value: '22:00', label: '10:00 PM (Late Dinner)', minutes: 22 * 60 },
  { value: '22:30', label: '10:30 PM (Late Dinner)', minutes: 22 * 60 + 30 },
];

const getTodayDateString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getTomorrowDateString = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getCurrentMinutes = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preSelectedItems = [],
}) => {
  const todayStr = getTodayDateString();
  const nowMins = getCurrentMinutes();
  const todayAvailableSlots = TIME_SLOTS.filter((s) => s.minutes > nowMins);

  const defaultDate = todayAvailableSlots.length > 0 ? todayStr : getTomorrowDateString();
  const defaultTime = todayAvailableSlots.length > 0 ? todayAvailableSlots[0].value : '12:00';

  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    email: '',
    date: defaultDate,
    time: defaultTime,
    guests: 2,
    specialRequests: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    bookingId: string;
    message: string;
  } | null>(null);

  // Compute available time slots depending on selected date
  const availableSlots = React.useMemo(() => {
    if (formData.date < todayStr) {
      return [];
    }
    if (formData.date === todayStr) {
      return TIME_SLOTS.filter((s) => s.minutes > nowMins);
    }
    return TIME_SLOTS;
  }, [formData.date, todayStr, nowMins]);

  // Adjust time if selected time is not in available slots
  useEffect(() => {
    if (formData.date < todayStr) {
      setFormData((prev) => ({
        ...prev,
        date: todayStr,
      }));
      return;
    }
    if (availableSlots.length > 0) {
      const isValidTime = availableSlots.some((s) => s.value === formData.time);
      if (!isValidTime) {
        setFormData((prev) => ({
          ...prev,
          time: availableSlots[0].value,
        }));
      }
    }
  }, [formData.date, availableSlots, todayStr, formData.time]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const timeLabel = TIME_SLOTS.find((t) => t.value === formData.time)?.label || formData.time;

    // Construct WhatsApp prefilled message
    let preOrderDetails = '';
    if (preSelectedItems.length > 0) {
      preOrderDetails = '\n\n*Pre-Ordered Menu Items:*\n' + preSelectedItems.map((pi) => `• ${pi.count}x ${pi.item.name} (₹${pi.item.price * pi.count})`).join('\n');
    }

    let notesText = '';
    if (formData.specialRequests && formData.specialRequests.trim()) {
      notesText = `\n\n*Special Notes:* ${formData.specialRequests.trim()}`;
    }

    const messageText = `*Table Reservation Request - Maya Multicuisine*\n----------------------------------------\n👤 *Name:* ${formData.name}\n📞 *Phone:* ${formData.phone}\n📅 *Date:* ${formData.date}\n⏰ *Time:* ${timeLabel}\n👥 *Guests:* ${formData.guests} ${formData.guests === 1 ? 'Guest' : 'Guests'}${preOrderDetails}${notesText}`;

    const waLink = `https://wa.me/919835120266?text=${encodeURIComponent(messageText)}`;
    setWhatsappUrl(waLink);

    // Open WhatsApp in new tab automatically
    try {
      window.open(waLink, '_blank');
    } catch (err) {
      console.error('Failed to open WhatsApp window automatically', err);
    }

    try {
      const response = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, seating: 'Main Dining Hall' }),
      });

      const data = await response.json();

      if (data.success) {
        setConfirmation({
          bookingId: data.bookingId,
          message: data.message,
        });
      } else {
        setConfirmation({
          bookingId: 'MAYA-' + Math.floor(100000 + Math.random() * 900000),
          message: `Reservation request created for ${formData.name} on ${formData.date} at ${timeLabel} for ${formData.guests} guest(s).`,
        });
      }
    } catch (err) {
      console.error(err);
      setConfirmation({
        bookingId: 'MAYA-' + Math.floor(100000 + Math.random() * 900000),
        message: `Reservation request created for ${formData.name} on ${formData.date} at ${timeLabel} for ${formData.guests} guest(s).`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setWhatsappUrl(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0D2B26]/90 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="relative w-full max-w-2xl bg-[#163832] border border-[#D4AF37] p-6 sm:p-10 shadow-[0_0_50px_rgba(212,175,55,0.25)] my-8 text-[#F3E9D2]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 border border-[#D4AF37]/30 flex items-center justify-center text-[#F3E9D2]/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {confirmation ? (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 border border-[#D4AF37] bg-[#0D2B26] flex items-center justify-center mx-auto text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.3)]">
              <CheckCircle2 className="w-8 h-8 text-[#D4AF37]" />
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-mono block mb-2">
                RESERVATION SUBMITTED • ID: {confirmation.bookingId}
              </span>
              <h3 className="font-serif text-3xl font-light italic mb-3 text-[#F3E9D2]">
                WhatsApp Message Sent
              </h3>
              <p className="text-sm text-[#F3E9D2]/75 leading-relaxed max-w-md mx-auto">
                {confirmation.message}
              </p>
            </div>

            {whatsappUrl && (
              <div className="p-4 bg-[#0D2B26] border border-[#25D366]/50 max-w-md mx-auto text-center space-y-3 shadow-lg">
                <p className="text-xs text-[#F3E9D2]/80">
                  If WhatsApp didn't open automatically, click below to send your booking message to <strong className="text-[#25D366]">9835120266</strong>:
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-[#0D2B26] font-bold text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-white transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send WhatsApp Message (9835120266)</span>
                </a>
              </div>
            )}

            <div className="p-6 bg-[#0D2B26] border border-[#D4AF37]/25 text-xs text-[#F3E9D2]/80 space-y-2 text-left max-w-md mx-auto font-light">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>For direct calls, call {RESTAURANT_INFO.phoneDisplay}</span>
              </p>
              {preSelectedItems.length > 0 && (
                <div className="pt-2 border-t border-[#F3E9D2]/10 mt-2">
                  <span className="text-[#D4AF37] uppercase tracking-widest text-[9px] block mb-1 font-mono">
                    Pre-Selected Meal Items Attached:
                  </span>
                  <ul className="list-disc list-inside text-[#F3E9D2]/70">
                    {preSelectedItems.map((pi) => (
                      <li key={pi.item.id}>
                        {pi.count}x {pi.item.name} (₹{pi.item.price * pi.count})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-3 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] text-xs font-bold uppercase tracking-[0.2em] hover:brightness-110 transition-all cursor-pointer shadow-lg"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] font-mono">
                Table Reservation — Lalpur, Ranchi
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-light italic mt-1 text-[#F3E9D2]">
                Reserve Your <span className="not-italic text-transparent bg-clip-text bg-gradient-to-r from-[#FFF5D6] via-[#F3E9D2] to-[#D4AF37]">Sanctuary</span>
              </h3>
              <p className="text-xs text-[#F3E9D2]/70 mt-2 font-light">
                Select your date, time, and guest count. Booking details will be sent directly via WhatsApp to <strong className="text-[#D4AF37]">9835120266</strong>.
              </p>
            </div>

            {preSelectedItems.length > 0 && (
              <div className="mb-6 p-4 bg-[#0D2B26] border-l-2 border-[#D4AF37] text-xs">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] block font-mono mb-1">
                  Attached Pre-Order ({preSelectedItems.reduce((s, i) => s + i.count, 0)} Items)
                </span>
                <div className="flex flex-wrap gap-2">
                  {preSelectedItems.map((pi) => (
                    <span
                      key={pi.item.id}
                      className="px-2.5 py-1 bg-[#163832] border border-[#D4AF37]/30 text-[11px] text-[#F3E9D2]/90"
                    >
                      {pi.count}x {pi.item.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F3E9D2]/70 mb-2 font-mono">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F3E9D2]/40" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Roy"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#0D2B26] border border-[#D4AF37]/30 pl-10 pr-4 py-3 text-[#F3E9D2] placeholder-[#F3E9D2]/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F3E9D2]/70 mb-2 font-mono">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#F3E9D2]/40" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98351 20266"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#0D2B26] border border-[#D4AF37]/30 pl-10 pr-4 py-3 text-[#F3E9D2] placeholder-[#F3E9D2]/30 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F3E9D2]/70 mb-2 font-mono">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={todayStr}
                    value={formData.date}
                    onChange={(e) => {
                      const selected = e.target.value;
                      if (selected >= todayStr) {
                        setFormData({ ...formData, date: selected });
                      }
                    }}
                    className="w-full bg-[#0D2B26] border border-[#D4AF37]/30 px-3 py-3 text-[#F3E9D2] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F3E9D2]/70 mb-2 font-mono">
                    Preferred Time *
                  </label>
                  <select
                    value={formData.time}
                    disabled={availableSlots.length === 0}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full bg-[#0D2B26] border border-[#D4AF37]/30 px-3 py-3 text-[#F3E9D2] focus:outline-none focus:border-[#D4AF37] disabled:opacity-50"
                  >
                    {availableSlots.length === 0 ? (
                      <option value="">No remaining slots today</option>
                    ) : (
                      availableSlots.map((slot) => (
                        <option key={slot.value} value={slot.value}>
                          {slot.label}
                        </option>
                      ))
                    )}
                  </select>
                  {availableSlots.length === 0 && (
                    <p className="text-[10px] text-[#D4AF37] mt-1 font-mono">
                      All slots for today have passed. Please select a future date.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F3E9D2]/70 mb-2 font-mono">
                    Guests *
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                    className="w-full bg-[#0D2B26] border border-[#D4AF37]/30 px-3 py-3 text-[#F3E9D2] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((g) => (
                      <option key={g} value={g}>
                        {g} {g === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#F3E9D2]/70 mb-2 font-mono">
                  Special Occasion or Dietary Notes
                </label>
                <textarea
                  rows={3}
                  placeholder="Anniversary, birthday cake request, high chair, spice preferences..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-[#0D2B26] border border-[#D4AF37]/30 p-3 text-[#F3E9D2] placeholder-[#F3E9D2]/30 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || availableSlots.length === 0}
                className="w-full py-4 bg-gradient-to-r from-[#D4AF37] via-[#F3E9D2] to-[#C5A059] text-[#0D2B26] font-bold text-xs uppercase tracking-[0.3em] hover:brightness-110 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)]"
              >
                <MessageSquare className="w-4 h-4 text-[#0D2B26]" />
                <span>{isSubmitting ? 'Sending Reservation...' : 'Complete Table Reservation'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
