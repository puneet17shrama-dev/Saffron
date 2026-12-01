import {useEffect} from 'react';
import {X, Plus} from 'lucide-react';
import {TreatItem} from '../data/sweets';
import {ResilientImage} from './ResilientImage';

interface TreatModalProps {
  treat: TreatItem | null;
  currentQty: number;
  onClose: () => void;
  onAddToBooking: (treatId: string) => void;
}

export function TreatModal({treat, currentQty, onClose, onAddToBooking}: TreatModalProps) {
  useEffect(() => {
    if (!treat) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [treat, onClose]);

  if (!treat) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="treat-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-xl border border-zinc-200 shadow-xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close treat details"
          className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/90 text-zinc-700 hover:text-zinc-900 border border-zinc-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1C3A]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="md:w-1/2 bg-zinc-100 shrink-0">
          <ResilientImage
            src={treat.imageUrl}
            illustrationType={treat.illustrationType}
            alt={treat.name}
            title={treat.name}
            className="w-full h-64 md:h-full object-cover"
          />
        </div>

        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <span>{treat.category}</span>
              <span aria-hidden="true">·</span>
              <span>{treat.portionLabel}</span>
              {treat.dietaryTags.length > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{treat.dietaryTags.join(' / ')}</span>
                </>
              )}
            </div>

            <div>
              <h3 id="treat-modal-title" className="font-display text-2xl font-semibold text-zinc-900">
                {treat.name}
              </h3>
              <p className="mt-1 text-lg font-semibold text-zinc-900 tabular-nums">
                ${treat.price.toFixed(2)}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-zinc-600">{treat.description}</p>

            <div className="pt-4 border-t border-zinc-200 space-y-3 text-xs">
              <div>
                <p className="font-semibold text-zinc-900 mb-1">Key Ingredients</p>
                <p className="text-zinc-600 leading-relaxed">{treat.ingredients.join(', ')}.</p>
              </div>
              <div>
                <p className="font-semibold text-zinc-900 mb-1">Allergens</p>
                <p className="text-zinc-600">{treat.allergens.join(', ')}</p>
              </div>
              <div>
                <p className="font-semibold text-zinc-900 mb-1">Storage &amp; Freshness</p>
                <p className="text-zinc-600">{treat.shelfLife}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex items-center justify-between gap-4">
            <div className="text-xs text-zinc-500 tabular-nums">
              {currentQty > 0 ? `${currentQty} in your custom order` : `Serves ~${treat.servingsPerUnit}`}
            </div>
            <button
              type="button"
              onClick={() => {
                onAddToBooking(treat.id);
                onClose();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7A1C3A] hover:bg-[#61152D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7A1C3A]"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Booking</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
