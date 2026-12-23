// Presentation-only sizing: preserve original sitekey, callbacks and verification.
if (window.matchMedia('(max-width: 420px)').matches) {
 document.querySelectorAll('.cf-turnstile').forEach(widget => { widget.dataset.size='compact'; });
}
