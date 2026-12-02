import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GalleryItem } from '../data/siteData';
import { ChevronLeftIcon, ChevronRightIcon, DollarIcon } from './Icons';

interface ImageLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  quoteCategory?: string;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  quoteCategory,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Light-dismiss fallback for browsers without native `closedby="any"` (e.g. Safari)
    let cleanupFallback: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback?.();
    };
  }, [onClose]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onChangeIndex]);

  const current = activeIndex !== null ? items[activeIndex] : null;
  const quotePath = quoteCategory
    ? `/get-price?type=${encodeURIComponent(quoteCategory)}`
    : '/get-price';

  return (
    <dialog
      ref={dialogRef}
      className="hof-lightbox"
      aria-label="Image gallery lightbox"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {current && activeIndex !== null && (
        <>
          <button
            type="button"
            className="hof-lightbox-close"
            aria-label="Close lightbox"
            onClick={() => dialogRef.current?.close()}
            autoFocus
          >
            &times;
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                className="hof-lightbox-nav hof-lightbox-prev"
                aria-label="Previous image"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }
              >
                <ChevronLeftIcon size={20} />
              </button>
              <button
                type="button"
                className="hof-lightbox-nav hof-lightbox-next"
                aria-label="Next image"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              >
                <ChevronRightIcon size={20} />
              </button>
            </>
          )}

          <div className="hof-lightbox-stage">
            <img
              src={current.src}
              alt={current.alt}
              className="hof-lightbox-img"
            />
          </div>
          <div className="hof-lightbox-footer">
            <div className="hof-lightbox-counter">
              Piece {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
              <span className="hof-lightbox-keys"> · &larr; / &rarr; · ESC</span>
            </div>
            <Link
              to={quotePath}
              className="hof-btn hof-btn-bronze hof-lightbox-cta"
              onClick={() => dialogRef.current?.close()}
            >
              <DollarIcon size={13} />
              <span>Request Price for This Piece</span>
            </Link>
          </div>
        </>
      )}
    </dialog>
  );
};
