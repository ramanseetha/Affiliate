// Analytics utility functions

export const trackEvent = (eventName, eventData = {}) => {
  console.log('Event tracked:', eventName, eventData);
  
  // Google Analytics
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventData);
  }
  
  // Facebook Pixel
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, eventData);
  }
};

export const trackCTAClick = (buttonText, sectionId) => {
  trackEvent('cta_click', {
    button_text: buttonText,
    section_id: sectionId,
    timestamp: new Date().toISOString()
  });
};

export const trackSectionView = (sectionId, sectionName) => {
  trackEvent('section_view', {
    section_id: sectionId,
    section_name: sectionName,
    timestamp: new Date().toISOString()
  });
};

export const trackPageLoad = (loadTime) => {
  trackEvent('page_load', {
    load_time: loadTime,
    timestamp: new Date().toISOString()
  });
};

export default {
  trackEvent,
  trackCTAClick,
  trackSectionView,
  trackPageLoad
};
