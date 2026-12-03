'use client';

import { useCallback, useEffect, useId, useRef } from 'react';
import Link from 'next/link';
import { useLenis } from 'lenis/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Landmark,
  X,
} from 'lucide-react';

const BANK_DETAILS = [
  {
    key: 'bank-name',
    label: 'Bank Name',
    value: 'STATE BANK OF INDIA',
    span: 'full',
  },
  {
    key: 'account-number',
    label: 'Account Number',
    value: '33454713045',
    highlight: true,
    monoValue: true,
    span: 'full',
  },
  {
    key: 'branch-name',
    label: 'Branch Name',
    value: 'Gurunanak College Campus Branch',
  },
  {
    key: 'ifsc-code',
    label: 'IFSC Code',
    value: 'SBIN0016642',
    monoValue: true,
  },
  {
    key: 'micr-code',
    label: 'MICR Code',
    value: '700002458',
    monoValue: true,
  },
  {
    key: 'swift-code',
    label: 'SWIFT Code',
    value: 'SBININBBFXD',
    monoValue: true,
  },
  {
    key: 'branch-address',
    label: 'Branch Address',
    value: '180/F, Nilganj Road, Dist North 24 Parganas, West Bengal 700114',
    span: 'full',
  },
];

const copyTimers = new WeakMap();
let lastAnnouncement = '';
let supportsDisplayTransition;

function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.CSS?.supports?.('overlay', 'auto')) &&
    canTransitionDisplay()
  );
}

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

function reportCopyFeedback(button, ok) {
  const tip = button.nextElementSibling;
  if (!tip) return;

  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');

  let message = ok ? 'Copied' : 'Copy failed';
  if (message === lastAnnouncement) {
    message += '\u00A0';
  }
  lastAnnouncement = message;

  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => {
    tip.textContent = message;
  });

  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2000)
  );
}

async function copyFieldTarget(button, target) {
  const text = target.matches('input, textarea')
    ? target.value
    : target.innerText.trim();
  if (!text) return;

  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard API unavailable');
    }
    await navigator.clipboard.writeText(text);
    reportCopyFeedback(button, true);
  } catch {
    if (legacyCopy(text)) {
      reportCopyFeedback(button, true);
    } else {
      reportCopyFeedback(button, false);
    }
  }
}

export default function RegistrationModal() {
  const dialogRef = useRef(null);
  const titleId = useId();
  const baseId = useId();
  const lenis = useLenis();

  const closeModal = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;

    lenis?.start();

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 2000)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [lenis]);

  const openModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.removeAttribute('data-closing');
    dialog.showModal();
    lenis?.stop();
  }, [lenis]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      dialog.removeAttribute('data-closing');
      lenis?.start();
    };

    const handleCancel = (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        closeModal();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);

    // Fallback light-dismiss for browsers without <dialog closedby="any">
    let cleanupOutsideDismiss = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          closeModal();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupOutsideDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
      cleanupOutsideDismiss();
    };
  }, [closeModal, lenis]);

  useEffect(() => {
    const onCommand = (event) => {
      if (
        typeof event.command === 'string' &&
        event.command.startsWith('--copy') &&
        event.source &&
        event.target &&
        dialogRef.current?.contains(event.source)
      ) {
        copyFieldTarget(event.source, event.target);
      }
    };

    const onFallbackClick = (event) => {
      if (event.defaultPrevented) return;
      const button = event.target.closest('button[command^="--copy"]');
      if (!button || !dialogRef.current?.contains(button)) return;
      const targetId = button.getAttribute('commandfor');
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) {
        copyFieldTarget(button, target);
      }
    };

    if ('CommandEvent' in window) {
      document.addEventListener('command', onCommand, true);
      return () => document.removeEventListener('command', onCommand, true);
    }

    document.addEventListener('click', onFallbackClick);
    return () => document.removeEventListener('click', onFallbackClick);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="group flex justify-center items-center gap-3 px-8 py-4.5 rounded-xl border border-white/10 glass-dark text-slate-300 hover:text-white hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 mono text-[11px] tracking-[3px] cursor-pointer"
      >
        Registration
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...{ closedby: 'any' }}
        className="registration-dialog"
      >
        <div
          className="relative rounded-3xl overflow-hidden text-left border border-white/10 shadow-[0_28px_90px_rgba(0,0,0,0.88)]"
          style={{
            background: 'linear-gradient(160deg, rgba(12, 17, 25, 0.98) 0%, rgba(5, 7, 10, 0.99) 100%)',
          }}
        >
          {/* Top gradient accent line matching UniversalCTA */}
          <div
            className="h-[2px] w-full"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(54,130,142,0.85), rgba(227,30,36,0.7), transparent)',
            }}
          />

          {/* Ambient corner glows */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-[90px]"
            style={{ background: 'rgba(54, 130, 142, 0.16)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full blur-[90px]"
            style={{ background: 'rgba(227, 30, 36, 0.1)' }}
          />

          {/* Header */}
          <div className="relative z-10 flex items-start justify-between gap-4 px-5 pt-6 pb-5 sm:px-8 sm:pt-7 border-b border-white/[0.07]">
            <div className="flex flex-col gap-2 min-w-0">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full border border-primary/25 bg-primary/10">
                <Landmark className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span className="mono text-[9px] sm:text-[10px] font-bold tracking-[2.5px] text-primary">
                  ADSoC 6.0 • Official Payment
                </span>
              </div>

              <h1 id={titleId} className="registration-dialog-title text-white mt-1">
                Bank Account <span className="text-gradient-primary">Details</span>
              </h1>

              <span className="font-body text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg">
                Use the official conference bank account below for registration fee transfers via NEFT, RTGS, IMPS, or SWIFT.
              </span>
            </div>

            <button
              type="button"
              autoFocus
              onClick={closeModal}
              aria-label="Close bank account details"
              className="shrink-0 w-10 h-10 rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-primary/50 hover:bg-primary/10 transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Bank Details Grid */}
          <div className="relative z-10 p-5 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {BANK_DETAILS.map((field) => {
                const valueId = `${baseId}-${field.key}`;
                return (
                  <div
                    key={field.key}
                    className={`group relative rounded-2xl border p-4 transition-colors duration-200 flex items-center justify-between gap-3 ${
                      field.span === 'full' ? 'sm:col-span-2' : ''
                    } ${
                      field.highlight
                        ? 'border-primary/30 bg-primary/[0.07] hover:border-primary/50'
                        : 'border-white/[0.08] bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="min-w-0 flex-1 flex flex-col gap-1">
                      <span
                        className={`mono text-[9px] sm:text-[10px] font-bold tracking-[2px] ${
                          field.highlight ? 'text-primary' : 'text-slate-400'
                        }`}
                      >
                        {field.label}
                      </span>
                      <span
                        id={valueId}
                        className={`text-white break-words select-all leading-snug ${
                          field.monoValue
                            ? 'font-mono text-sm sm:text-base font-semibold tracking-wider tabular-nums'
                            : 'font-body text-sm sm:text-[15px] font-medium'
                        }`}
                      >
                        {field.value}
                      </span>
                    </div>

                    <span className="registration-copy-wrap">
                      <button
                        type="button"
                        command="--copy"
                        commandfor={valueId}
                        className="registration-copy-btn inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 hover:text-white hover:border-primary/50 hover:bg-primary/15 transition-all duration-200 mono text-[10px] font-bold tracking-[1.5px] cursor-pointer"
                      >
                        <Copy className="icon-copy w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <Check className="icon-check w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          Copy<span className="sr-only"> {field.label}</span>
                        </span>
                      </button>
                      <span className="registration-copy-tip" role="status" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="relative z-10 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 px-5 pb-6 pt-4 sm:px-8 sm:pb-7 border-t border-white/[0.07] bg-white/[0.015]">
            <Link
              href="/conference/guidelines"
              onClick={closeModal}
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 mono text-[10px] font-bold tracking-[2px] text-primary hover:text-white transition-colors py-2"
            >
              <span>View Registration Fee Structure</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={closeModal}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/20 text-slate-200 hover:text-white transition-colors mono text-[10px] font-bold tracking-[2px] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
