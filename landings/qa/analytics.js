// Dedicated Issue Number One web stream, independent of shared Firebase auth.
const measurementId = 'G-8KQNZE50GY';

// Static markup only. Keep arbitrary query parameters out of page locations.
export const analytics = `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", "${measurementId}", {page_location: location.origin + location.pathname});
</script>`;
