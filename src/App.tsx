import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Check, Plus} from 'lucide-react';
import {
  CRAFT_IMAGE_URL,
  CRAFT_PILLARS,
  CustomBooking,
  HERO_IMAGE_URL,
  SERVICE_HIGHLIGHTS,
  TREATS_CATALOG,
  TreatCategory,
  TreatItem,
} from './data/sweets';
import {Navbar} from './components/Navbar';
import {ResilientImage} from './components/ResilientImage';
import {TreatModal} from './components/TreatModal';
import {BookingSection} from './components/BookingSection';

const STORAGE_KEY = 'saffron_crumb_custom_bookings_v1';

type CategoryFilter = 'All Treats' | TreatCategory;

const FILTER_OPTIONS: CategoryFilter[] = [
  'All Treats',
  'Signature Confections',
  'Pastries & Tarts',
  'Gift Collections',
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All Treats');
  const [activeTreatModal, setActiveTreatModal] = useState<TreatItem | null>(null);
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>({
    'pistachio-rosewater-tarts': 1,
    'saffron-cardamom-fudge': 1,
  });
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const [bookings, setBookings] = useState<CustomBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch {
      // Ignore storage read errors in restricted frames
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage write errors
    }
  }, [bookings]);

  const filteredTreats = useMemo(() => {
    if (activeCategory === 'All Treats') return TREATS_CATALOG;
    return TREATS_CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleUpdateQuantity = (treatId: string, delta: number) => {
    setSelectedQuantities((prev) => {
      const nextQty = Math.max(0, (prev[treatId] || 0) + delta);
      if (nextQty === 0) {
        const copy = {...prev};
        delete copy[treatId];
        return copy;
      }
      return {...prev, [treatId]: nextQty};
    });
  };

  const handleAddFromCatalog = (treatId: string) => {
    handleUpdateQuantity(treatId, 1);
    setJustAddedId(treatId);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === treatId ? null : curr));
    }, 1600);
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    el?.scrollIntoView({behavior: 'smooth'});
  };

  const handleSaveBooking = (booking: CustomBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleDeleteBooking = (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  const totalSelectedBoxes = Object.values(selectedQuantities).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-zinc-900">
      <Navbar onBookClick={() => scrollToSection('#booking')} />

      <main className="flex-1">
        {/* Section 1: Home / Hero */}
        <section id="home" className="bg-white border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                  <span>Small-Batch Patisserie</span>
                  <span aria-hidden="true">·</span>
                  <span>San Francisco</span>
                </div>

                <h1
                  className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 leading-[1.12]"
                  style={{textWrap: 'balance'}}
                >
                  Handcrafted sweets, composed for every table.
                </h1>

                <p className="text-base leading-relaxed text-zinc-600 max-w-lg">
                  We craft delicate saffron milk confections, pistachio rosewater tarts, and tempered dark chocolate bonbons each morning using whole botanicals and cultured butter.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('#booking')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#7A1C3A] hover:bg-[#61152D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A1C3A]"
                  >
                    <span>Book Custom Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#treats"
                    className="inline-flex items-center px-4 py-3 text-sm font-medium text-zinc-800 hover:text-[#7A1C3A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1C3A] rounded-lg"
                  >
                    Explore Treats
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                  <ResilientImage
                    src={HERO_IMAGE_URL}
                    alt="Pistachio rosewater tarts, saffron cardamom milk fudge squares, and dark chocolate hazelnut bonbons arranged on pale limestone"
                    title="Saffron & Crumb Signature Selection"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4-column craft & service strip below hero split */}
          <div className="border-t border-zinc-200 bg-neutral-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
              {SERVICE_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                  <p className="text-sm font-semibold text-zinc-900">{item.label}</p>
                  <p className="mt-1 text-xs text-zinc-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: About the Sweets (Our Craft) */}
        <section id="about" className="py-20 lg:py-24 bg-neutral-50 border-b border-zinc-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-5">
                <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                  <ResilientImage
                    src={CRAFT_IMAGE_URL}
                    alt="Pastry chef placing Kashmiri saffron threads and crushed pistachios onto hand-finished sweets on a marble counter"
                    title="Daily Small-Batch Finishing"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <p className="text-xs font-medium text-zinc-500">
                    About the Sweets · Philosophy &amp; Technique
                  </p>
                  <h2
                    className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 tracking-tight"
                    style={{textWrap: 'balance'}}
                  >
                    Honest dairy, whole spices, and 30% less sugar.
                  </h2>
                  <p className="text-base leading-relaxed text-zinc-600 max-w-2xl">
                    Traditional celebration sweets are often weighed down by heavy syrups that mask the ingredients underneath. We slow-reduce grass-fed milk in copper pans, roast whole tree nuts to order, and let natural aromatics lead every bite.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-zinc-200">
                  {CRAFT_PILLARS.map((pillar) => (
                    <div key={pillar.number} className="space-y-2">
                      <p className="text-xs font-semibold text-[#7A1C3A] tabular-nums">{pillar.number}.</p>
                      <h3 className="text-sm font-semibold text-zinc-900">{pillar.title}</h3>
                      <p className="text-xs leading-relaxed text-zinc-600">{pillar.description}</p>
                    </div>
                  ))}
                </div>

                {/* Claim-to-Proof Adjacency: Attributable Testimonial */}
                <figure className="p-6 bg-white border border-zinc-200 rounded-xl space-y-3">
                  <blockquote className="text-sm leading-relaxed text-zinc-700">
                    &ldquo;We booked 120 custom saffron and pistachio boxes for our architectural gallery dinner—every box arrived ribboned at 9 a.m. sharp, and guests asked for the bakery before coffee was poured.&rdquo;
                  </blockquote>
                  <figcaption className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-900">Nadia Kapoor</span>
                    <span aria-hidden="true">·</span>
                    <span>Hospitality Director, Studio Veranda</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Tasty Treats Offered */}
        <section id="treats" className="py-20 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-zinc-500">
                  Menu &amp; Tasting Boxes · Prepared Fresh Daily
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold text-zinc-900 tracking-tight"
                  style={{textWrap: 'balance'}}
                >
                  Tasty treats offered for counter pickup &amp; custom events.
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {totalSelectedBoxes > 0 && (
                  <button
                    type="button"
                    onClick={() => scrollToSection('#booking')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#7A1C3A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="tabular-nums">{totalSelectedBoxes} selected in booking</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Interactive category filter controls */}
                <div
                  role="group"
                  aria-label="Filter treats by category"
                  className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg"
                >
                  {FILTER_OPTIONS.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeCategory === category
                          ? 'bg-white text-zinc-900 shadow-sm'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Uniform 3-Column Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTreats.map((treat) => {
                const qtyInOrder = selectedQuantities[treat.id] || 0;
                const isJustAdded = justAddedId === treat.id;

                return (
                  <article
                    key={treat.id}
                    className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveTreatModal(treat)}
                      className="block w-full aspect-[4/3] bg-zinc-100 overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7A1C3A]"
                      aria-label={`View details for ${treat.name}`}
                    >
                      <ResilientImage
                        src={treat.imageUrl}
                        illustrationType={treat.illustrationType}
                        alt={treat.name}
                        title={treat.name}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-2">
                        {/* Unboxed metadata with typographic separator */}
                        <div className="flex items-center gap-2 text-xs text-zinc-500">
                          <span>{treat.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{treat.portionLabel}</span>
                          {treat.featuredNote && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#7A1C3A] font-medium">{treat.featuredNote}</span>
                            </>
                          )}
                        </div>

                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="text-base font-semibold text-zinc-900">
                            {treat.name}
                          </h3>
                          <span className="text-sm font-semibold text-zinc-900 tabular-nums shrink-0">
                            ${treat.price.toFixed(2)}
                          </span>
                        </div>

                        <p className="text-sm text-zinc-600 leading-relaxed">
                          {treat.tastingNote}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveTreatModal(treat)}
                          className="text-xs font-medium text-zinc-700 hover:text-zinc-900 underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Ingredients &amp; Details
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAddFromCatalog(treat.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isJustAdded
                              ? 'bg-emerald-800 text-white'
                              : 'bg-zinc-900 text-white hover:bg-[#7A1C3A]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>
                                {qtyInOrder > 0 ? `Add Another (${qtyInOrder})` : 'Add to Booking'}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Custom Order Booking System */}
        <BookingSection
          selectedQuantities={selectedQuantities}
          onUpdateQuantity={handleUpdateQuantity}
          onSetQuantities={setSelectedQuantities}
          bookings={bookings}
          onSaveBooking={handleSaveBooking}
          onDeleteBooking={handleDeleteBooking}
        />
      </main>

      {/* Clean Quiet Editorial Footer */}
      <footer className="bg-white border-t border-zinc-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-1.5">
            <p className="font-display text-lg font-semibold text-zinc-900">Saffron &amp; Crumb</p>
            <p className="text-xs text-zinc-600">
              742 Valencia St, San Francisco · Wed – Sun, 9:00 AM – 6:30 PM
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
            <a href="#home" className="hover:text-zinc-900 transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-zinc-900 transition-colors">
              Our Craft
            </a>
            <a href="#treats" className="hover:text-zinc-900 transition-colors">
              Treats
            </a>
            <a href="#booking" className="hover:text-zinc-900 transition-colors">
              Custom Orders
            </a>
          </div>

          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Saffron &amp; Crumb Patisserie. All rights reserved.
          </p>
        </div>
      </footer>

      <TreatModal
        treat={activeTreatModal}
        currentQty={activeTreatModal ? selectedQuantities[activeTreatModal.id] || 0 : 0}
        onClose={() => setActiveTreatModal(null)}
        onAddToBooking={handleAddFromCatalog}
      />
    </div>
  );
}
