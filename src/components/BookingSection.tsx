import {FormEvent, useMemo, useState} from 'react';
import {
  Calendar,
  CheckCircle2,
  AlertCircle,
  Minus,
  Plus,
  Printer,
  Trash2,
  ArrowRight,
  Clock,
  MapPin,
} from 'lucide-react';
import {
  CustomBooking,
  CustomOrderItem,
  FulfillmentMethod,
  OccasionType,
  TREATS_CATALOG,
  TimeWindow,
} from '../data/sweets';

interface BookingSectionProps {
  selectedQuantities: Record<string, number>;
  onUpdateQuantity: (treatId: string, delta: number) => void;
  onSetQuantities: (next: Record<string, number>) => void;
  bookings: CustomBooking[];
  onSaveBooking: (booking: CustomBooking) => void;
  onDeleteBooking: (bookingId: string) => void;
}

const OCCASIONS: OccasionType[] = [
  'Wedding & Milestone',
  'Corporate Gifting',
  'Dinner & Birthday',
  'Seasonal Assortment',
];

const TIME_WINDOWS: TimeWindow[] = [
  'Morning (9:00 – 12:00)',
  'Afternoon (12:00 – 16:00)',
  'Evening (16:00 – 18:30)',
];

const DIETARY_OPTIONS = [
  'Eggless Preparation',
  'Nut-Free Kitchen Prep',
  'Reduced Sugar Glaze',
  'Custom Ribbon & Gift Card',
];

function getDateInputString(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  selectedQuantities,
  onUpdateQuantity,
  onSetQuantities,
  bookings,
  onSaveBooking,
  onDeleteBooking,
}: BookingSectionProps) {
  const minBookingDate = useMemo(() => getDateInputString(2), []);
  const defaultBookingDate = useMemo(() => getDateInputString(5), []);

  const [activeTab, setActiveTab] = useState<'new' | 'saved'>('new');
  const [occasion, setOccasion] = useState<OccasionType>('Dinner & Birthday');
  const [guestCount, setGuestCount] = useState<number>(24);
  const [bespokeNotes, setBespokeNotes] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>(defaultBookingDate);
  const [timeWindow, setTimeWindow] = useState<TimeWindow>('Afternoon (12:00 – 16:00)');
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('Bakery Pickup');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [dietaryOptions, setDietaryOptions] = useState<string[]>([]);
  const [ribbonMessage, setRibbonMessage] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [confirmedBooking, setConfirmedBooking] = useState<CustomBooking | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const selectedItems: CustomOrderItem[] = useMemo(() => {
    return TREATS_CATALOG.filter((t) => (selectedQuantities[t.id] || 0) > 0).map((t) => ({
      treatId: t.id,
      quantity: selectedQuantities[t.id],
    }));
  }, [selectedQuantities]);

  const {subtotal, deliveryFee, total, estimatedServings} = useMemo(() => {
    let sub = 0;
    let servings = 0;
    for (const item of selectedItems) {
      const treat = TREATS_CATALOG.find((t) => t.id === item.treatId);
      if (treat) {
        sub += treat.price * item.quantity;
        servings += treat.servingsPerUnit * item.quantity;
      }
    }
    const fee = fulfillment === 'Local Chilled Delivery' ? 18 : 0;
    return {
      subtotal: sub,
      deliveryFee: fee,
      total: sub + fee,
      estimatedServings: servings,
    };
  }, [selectedItems, fulfillment]);

  const toggleDietary = (opt: string) => {
    setDietaryOptions((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (selectedItems.length === 0 && !bespokeNotes.trim()) {
      setFormError('Please select at least one treat box or describe your bespoke order request.');
      return;
    }
    if (!eventDate || eventDate < minBookingDate) {
      setFormError(`Custom orders require at least 48 hours notice (earliest available: ${minBookingDate}).`);
      return;
    }
    if (fulfillment === 'Local Chilled Delivery' && !deliveryAddress.trim()) {
      setFormError('Please provide a local delivery street address.');
      return;
    }
    if (!customerName.trim() || !customerEmail.trim() || !customerPhone.trim()) {
      setFormError('Please enter your full name, email address, and phone number.');
      return;
    }

    const randomCode = Math.floor(100 + Math.random() * 900);
    const bookingId = `SC-${eventDate.slice(2, 4)}${eventDate.slice(5, 7)}-${randomCode}`;

    const newBooking: CustomBooking = {
      id: bookingId,
      createdAt: new Date().toISOString(),
      occasion,
      guestCount: Math.max(1, guestCount),
      items: selectedItems,
      bespokeNotes: bespokeNotes.trim(),
      eventDate,
      timeWindow,
      fulfillment,
      deliveryAddress: fulfillment === 'Local Chilled Delivery' ? deliveryAddress.trim() : '742 Valencia St, San Francisco',
      dietaryOptions,
      ribbonMessage: ribbonMessage.trim(),
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      subtotal,
      deliveryFee,
      total,
      status: occasion === 'Wedding & Milestone' ? 'Confirmed — Pending Tasting' : 'Confirmed — Scheduled',
    };

    onSaveBooking(newBooking);
    setConfirmedBooking(newBooking);
  };

  const handleResetForNewBooking = () => {
    setConfirmedBooking(null);
    setBespokeNotes('');
    setRibbonMessage('');
    setFormError('');
    onSetQuantities({});
  };

  const handleLoadIntoBuilder = (booking: CustomBooking) => {
    const nextQty: Record<string, number> = {};
    for (const item of booking.items) {
      nextQty[item.treatId] = item.quantity;
    }
    onSetQuantities(nextQty);
    setOccasion(booking.occasion);
    setGuestCount(booking.guestCount);
    setBespokeNotes(booking.bespokeNotes);
    setDietaryOptions(booking.dietaryOptions);
    setRibbonMessage(booking.ribbonMessage);
    setFulfillment(booking.fulfillment);
    if (booking.fulfillment === 'Local Chilled Delivery') {
      setDeliveryAddress(booking.deliveryAddress);
    }
    setConfirmedBooking(null);
    setActiveTab('new');
  };

  return (
    <section id="booking" className="py-20 lg:py-24 bg-zinc-100/80 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Custom Order Booking System · Minimum 48-Hour Notice
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Reserve bespoke sweets for your gathering.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Booking sections"
            className="inline-flex items-center p-1 bg-zinc-200/80 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'new'}
              onClick={() => setActiveTab('new')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'new'
                  ? 'bg-white text-zinc-900 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Request Custom Order
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'saved'}
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                activeTab === 'saved'
                  ? 'bg-white text-zinc-900 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Saved Bookings ({bookings.length})
            </button>
          </div>
        </div>

        {activeTab === 'saved' ? (
          <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
            {bookings.length === 0 ? (
              <div className="py-12 text-center max-w-md mx-auto space-y-4">
                <Calendar className="w-8 h-8 text-zinc-400 mx-auto" strokeWidth={1.5} />
                <h3 className="font-display text-xl font-semibold text-zinc-900">
                  No custom bookings saved yet
                </h3>
                <p className="text-sm text-zinc-600">
                  Configure your treat selection, event date, and pickup window to reserve a freshly prepared custom order.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('new')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7A1C3A] hover:bg-[#61152D] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Start a Custom Booking</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="divide-y divide-zinc-200">
                {bookings.map((booking) => (
                  <div key={booking.id} className="py-6 first:pt-0 last:pb-0 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                        <span className="font-semibold text-zinc-900 tabular-nums">Ref #{booking.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{booking.occasion}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-800 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {booking.status}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-zinc-900">
                        {booking.customerName} — {booking.eventDate} ({booking.timeWindow})
                      </h3>

                      <p className="text-sm text-zinc-600">
                        {booking.items.length > 0
                          ? booking.items
                              .map((item) => {
                                const treat = TREATS_CATALOG.find((t) => t.id === item.treatId);
                                return treat ? `${item.quantity}x ${treat.name}` : '';
                              })
                              .filter(Boolean)
                              .join(', ')
                          : 'Bespoke Inquiry Only'}
                        {booking.bespokeNotes ? ` · Note: "${booking.bespokeNotes}"` : ''}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 tabular-nums">
                        <span>{booking.guestCount} guests</span>
                        <span aria-hidden="true">·</span>
                        <span>{booking.fulfillment}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-zinc-900">Est. Total ${booking.total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleLoadIntoBuilder(booking)}
                        className="px-4 py-2 text-xs font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Re-Book Items
                      </button>

                      {pendingDeleteId === booking.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteBooking(booking.id);
                              setPendingDeleteId(null);
                            }}
                            className="px-3 py-2 text-xs font-medium text-white bg-red-700 hover:bg-red-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Confirm Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(null)}
                            className="px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Keep
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(booking.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : confirmedBooking ? (
          <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-10 max-w-3xl mx-auto">
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-zinc-200">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{confirmedBooking.status}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-900">
                  Booking Confirmed — #{confirmedBooking.id}
                </h3>
                <p className="text-sm text-zinc-600">
                  A copy of your reservation summary has been prepared for {confirmedBooking.customerEmail}.
                </p>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Summary</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-b border-zinc-200 text-sm">
              <div>
                <p className="text-xs text-zinc-500 mb-1">Scheduled Date</p>
                <p className="font-medium text-zinc-900 tabular-nums">{confirmedBooking.eventDate}</p>
                <p className="text-xs text-zinc-600 mt-0.5">{confirmedBooking.timeWindow}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 mb-1">Fulfillment</p>
                <p className="font-medium text-zinc-900">{confirmedBooking.fulfillment}</p>
                <p className="text-xs text-zinc-600 mt-0.5">{confirmedBooking.deliveryAddress}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-500 mb-1">Occasion &amp; Guests</p>
                <p className="font-medium text-zinc-900">{confirmedBooking.occasion}</p>
                <p className="text-xs text-zinc-600 mt-0.5 tabular-nums">
                  {confirmedBooking.guestCount} guests
                </p>
              </div>
            </div>

            <div className="py-6 border-b border-zinc-200 space-y-3">
              <p className="text-xs font-semibold text-zinc-500">Reserved Confections</p>
              {confirmedBooking.items.length > 0 ? (
                <ul className="space-y-2 text-sm">
                  {confirmedBooking.items.map((item) => {
                    const treat = TREATS_CATALOG.find((t) => t.id === item.treatId);
                    if (!treat) return null;
                    return (
                      <li key={item.treatId} className="flex items-center justify-between gap-4">
                        <span className="text-zinc-800">
                          <span className="font-medium tabular-nums">{item.quantity} ×</span> {treat.name}{' '}
                          <span className="text-zinc-500">({treat.portionLabel})</span>
                        </span>
                        <span className="font-medium text-zinc-900 tabular-nums">
                          ${(treat.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-zinc-600">Bespoke chef consultation request</p>
              )}

              {confirmedBooking.bespokeNotes && (
                <p className="text-sm text-zinc-600 pt-2">
                  <span className="font-medium text-zinc-900">Bespoke notes:</span> {confirmedBooking.bespokeNotes}
                </p>
              )}
              {confirmedBooking.dietaryOptions.length > 0 && (
                <p className="text-sm text-zinc-600">
                  <span className="font-medium text-zinc-900">Preferences:</span>{' '}
                  {confirmedBooking.dietaryOptions.join(', ')}
                </p>
              )}
              {confirmedBooking.ribbonMessage && (
                <p className="text-sm text-zinc-600">
                  <span className="font-medium text-zinc-900">Gift Card Note:</span> &ldquo;{confirmedBooking.ribbonMessage}&rdquo;
                </p>
              )}
            </div>

            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm text-zinc-600 tabular-nums">
                  Estimated Total: <span className="text-lg font-semibold text-zinc-900">${confirmedBooking.total.toFixed(2)}</span>
                </p>
                <p className="text-xs text-zinc-500 tabular-nums">
                  50% kitchen deposit (${(confirmedBooking.total * 0.5).toFixed(2)}) invoiced upon chef schedule check.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('saved')}
                  className="px-4 py-2.5 text-sm font-medium text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Saved Bookings
                </button>
                <button
                  type="button"
                  onClick={handleResetForNewBooking}
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#7A1C3A] hover:bg-[#61152D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book Another Order
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" noValidate>
            {/* Left Form Column */}
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-8">
              {/* Step 1: Occasion & Scale */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-zinc-900">
                    01. Occasion &amp; Guest Count
                  </h3>
                  <span className="text-xs text-zinc-500">Step 1 of 4</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setOccasion(occ)}
                      className={`px-4 py-3 text-left text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                        occasion === occ
                          ? 'border-[#7A1C3A] bg-[#7A1C3A]/5 text-zinc-900'
                          : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <label htmlFor="guest-count" className="block text-sm font-medium text-zinc-800 mb-2">
                    Estimated Guest Count
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      id="guest-count"
                      type="number"
                      min={4}
                      max={500}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 1))}
                      className="w-28 px-3.5 py-2 text-sm font-medium text-zinc-900 bg-white border border-zinc-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    />
                    {[12, 24, 50, 100].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setGuestCount(preset)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border tabular-nums transition-colors cursor-pointer ${
                          guestCount === preset
                            ? 'border-zinc-900 bg-zinc-900 text-white'
                            : 'border-zinc-200 text-zinc-600 hover:border-zinc-300'
                        }`}
                      >
                        {preset} guests
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <hr className="border-zinc-200" />

              {/* Step 2: Select Treats */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-zinc-900">
                    02. Curate Your Sweets
                  </h3>
                  <span className="text-xs text-zinc-500">Step 2 of 4</span>
                </div>

                <div className="divide-y divide-zinc-200 border border-zinc-200 rounded-lg">
                  {TREATS_CATALOG.map((treat) => {
                    const qty = selectedQuantities[treat.id] || 0;
                    return (
                      <div
                        key={treat.id}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-zinc-500">
                            <span>{treat.portionLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">Serves ~{treat.servingsPerUnit}</span>
                          </div>
                          <p className="text-sm font-semibold text-zinc-900 truncate">{treat.name}</p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                          <span className="text-sm font-medium text-zinc-900 tabular-nums">
                            ${treat.price.toFixed(2)}
                          </span>

                          <div className="inline-flex items-center border border-zinc-300 rounded-lg bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(treat.id, -1)}
                              disabled={qty === 0}
                              aria-label={`Remove one ${treat.name}`}
                              className="w-9 h-9 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100 disabled:opacity-35 disabled:hover:bg-transparent rounded-l-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-9 text-center text-sm font-semibold text-zinc-900 tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(treat.id, 1)}
                              aria-label={`Add one ${treat.name}`}
                              className="w-9 h-9 inline-flex items-center justify-center text-zinc-700 hover:bg-zinc-100 rounded-r-lg transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div>
                  <label htmlFor="bespoke-notes" className="block text-sm font-medium text-zinc-800 mb-2">
                    Bespoke Flavor, Tiered Cake, or Monogram Request (Optional)
                  </label>
                  <textarea
                    id="bespoke-notes"
                    rows={3}
                    value={bespokeNotes}
                    onChange={(e) => setBespokeNotes(e.target.value)}
                    placeholder="E.g., Two-tier pistachio cardamom celebration cake, gold foil company crest on gift sleeves, or seasonal citrus tartlets..."
                    className="w-full px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                  />
                </div>
              </div>

              <hr className="border-zinc-200" />

              {/* Step 3: Schedule & Fulfillment */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-zinc-900">
                    03. Date &amp; Fulfillment
                  </h3>
                  <span className="text-xs text-zinc-500">Step 3 of 4</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="event-date" className="block text-sm font-medium text-zinc-800 mb-1.5">
                      Pickup or Event Date
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      min={minBookingDate}
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    />
                  </div>

                  <div>
                    <label htmlFor="time-window" className="block text-sm font-medium text-zinc-800 mb-1.5">
                      Preferred Time Window
                    </label>
                    <select
                      id="time-window"
                      value={timeWindow}
                      onChange={(e) => setTimeWindow(e.target.value as TimeWindow)}
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-900 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    >
                      {TIME_WINDOWS.map((tw) => (
                        <option key={tw} value={tw}>
                          {tw}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {(['Bakery Pickup', 'Local Chilled Delivery'] as FulfillmentMethod[]).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFulfillment(method)}
                      className={`p-3.5 text-left rounded-lg border transition-colors cursor-pointer ${
                        fulfillment === method
                          ? 'border-[#7A1C3A] bg-[#7A1C3A]/5'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-zinc-900">{method}</span>
                        <span className="text-xs font-medium text-zinc-600 tabular-nums">
                          {method === 'Bakery Pickup' ? 'Complimentary' : '+$18.00'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-500">
                        {method === 'Bakery Pickup'
                          ? '742 Valencia St, San Francisco'
                          : 'Refrigerated van within 15 miles'}
                      </p>
                    </button>
                  ))}
                </div>

                {fulfillment === 'Local Chilled Delivery' && (
                  <div>
                    <label htmlFor="delivery-address" className="block text-sm font-medium text-zinc-800 mb-1.5">
                      Delivery Street Address &amp; Suite
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Street address, neighborhood, and venue contact note"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    />
                  </div>
                )}
              </div>

              <hr className="border-zinc-200" />

              {/* Step 4: Dietary & Contact */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-zinc-900">
                    04. Preferences &amp; Contact Details
                  </h3>
                  <span className="text-xs text-zinc-500">Step 4 of 4</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DIETARY_OPTIONS.map((opt) => {
                    const checked = dietaryOptions.includes(opt);
                    return (
                      <label
                        key={opt}
                        className={`flex items-center gap-3 px-3.5 py-2.5 text-sm rounded-lg border cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#7A1C3A] bg-[#7A1C3A]/5 text-zinc-900 font-medium'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleDietary(opt)}
                          className="w-4 h-4 accent-[#7A1C3A] rounded"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>

                {dietaryOptions.includes('Custom Ribbon & Gift Card') && (
                  <div>
                    <label htmlFor="ribbon-message" className="block text-sm font-medium text-zinc-800 mb-1.5">
                      Handwritten Gift Card Message
                    </label>
                    <input
                      id="ribbon-message"
                      type="text"
                      maxLength={140}
                      value={ribbonMessage}
                      onChange={(e) => setRibbonMessage(e.target.value)}
                      placeholder="Short note printed on cotton cardstock"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div>
                    <label htmlFor="customer-name" className="block text-sm font-medium text-zinc-800 mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Maya Lin"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-email" className="block text-sm font-medium text-zinc-800 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="customer-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="maya@example.com"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="customer-phone" className="block text-sm font-medium text-zinc-800 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(415) 555-0194"
                      className="w-full px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 bg-white border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7A1C3A]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sticky Summary Sidebar */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="pb-4 border-b border-zinc-200">
                <h3 className="font-display text-xl font-semibold text-zinc-900">
                  Custom Order Summary
                </h3>
                <p className="mt-1 text-xs text-zinc-500">
                  {occasion} · <span className="tabular-nums">{guestCount} guests</span>
                </p>
              </div>

              {selectedItems.length === 0 ? (
                <div className="py-6 px-4 bg-zinc-50 rounded-lg border border-zinc-200 text-sm text-zinc-600">
                  No signature boxes selected yet. Use the steppers on the left or click &ldquo;Add to Booking&rdquo; on any treat above.
                </div>
              ) : (
                <ul className="space-y-3 text-sm">
                  {selectedItems.map((item) => {
                    const treat = TREATS_CATALOG.find((t) => t.id === item.treatId);
                    if (!treat) return null;
                    return (
                      <li key={item.treatId} className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-medium text-zinc-900">
                            <span className="tabular-nums">{item.quantity} ×</span> {treat.name}
                          </p>
                          <p className="text-xs text-zinc-500 tabular-nums">
                            {treat.portionLabel} · Serves ~{treat.servingsPerUnit * item.quantity}
                          </p>
                        </div>
                        <span className="font-medium text-zinc-900 tabular-nums shrink-0">
                          ${(treat.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="pt-4 border-t border-zinc-200 space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-zinc-600">
                  <span>Estimated Yield</span>
                  <span className="tabular-nums font-medium text-zinc-900">
                    {estimatedServings > 0 ? `~${estimatedServings} servings` : 'Custom quote'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-zinc-600">
                  <span>Confections Subtotal</span>
                  <span className="tabular-nums font-medium text-zinc-900">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-zinc-600">
                  <span>{fulfillment}</span>
                  <span className="tabular-nums font-medium text-zinc-900">
                    {deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : '$0.00'}
                  </span>
                </div>
                <div className="pt-3 border-t border-zinc-200 flex items-baseline justify-between">
                  <span className="font-semibold text-zinc-900">Estimated Total</span>
                  <span className="font-display text-2xl font-semibold text-zinc-900 tabular-nums">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-zinc-500 pt-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>{eventDate} · {timeWindow}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>
                    {fulfillment === 'Bakery Pickup'
                      ? 'Pickup at 742 Valencia St, San Francisco'
                      : deliveryAddress.trim() || 'Chilled local courier delivery'}
                  </span>
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 text-xs font-medium text-red-900 bg-red-50 border border-red-200 rounded-lg"
                >
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm font-medium text-white bg-[#7A1C3A] hover:bg-[#61152D] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A1C3A]"
              >
                Confirm Custom Booking
              </button>

              <p className="text-xs text-zinc-500 text-center">
                No online charge today. Our pastry team confirms kitchen availability within 4 business hours.
              </p>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
