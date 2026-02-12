import React, { useEffect, useRef, useState } from 'react';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const embedInitializedRef = useRef(false);

  // Accessing Vite environment variables
  const practiceSlug = import.meta.env.VITE_WITHIN_PRACTICE_SLUG;
  const widgetUrl = import.meta.env.VITE_WITHIN_WIDGET_URL;

  useEffect(() => {
    // Avoid double init (e.g. React Strict Mode runs effect twice in dev)
    if (embedInitializedRef.current) return;

    const script = document.createElement('script');
    script.src = `${widgetUrl}/loader.min.js`;
    script.async = true;
    document.body.appendChild(script);

    script.onload = () => {
      if (embedInitializedRef.current) return;
      if (window.WithinWidget) {
        embedInitializedRef.current = true;
        window.WithinWidget.init({
          mode: 'embed',
          practiceSlug: practiceSlug,
          widgetUrl: widgetUrl,
          containerId: 'appointment-widget-container',
          onReady: () => setIsLoaded(true),
          onError: (err) => console.error('Widget Error:', err),
        });
      }
    };

    return () => {
      // Only remove script if we never initialized (real unmount)
      if (!embedInitializedRef.current && script.parentNode) {
        document.body.removeChild(script);
      }
    };
  }, [practiceSlug, widgetUrl]);

  const openPopup = () => {
    if (window.WithinWidget) {
      window.WithinWidget.init({
        mode: 'popup',
        practiceSlug: practiceSlug,
        widgetUrl: widgetUrl,
      });
    }
  };

  return (
    <div
      style={{
        fontFamily: 'sans-serif',
        padding: '40px',
        backgroundColor: '#f4f7f6',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        }}
      >
        <h1>Dev Clinic Special ReactJs Patient Portal </h1>
        <p>Welcome! Please use the options below to book your appointment.</p>

        <div style={{ marginBottom: '20px' }}>
          <button
            onClick={openPopup}
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Book via Popup
          </button>
        </div>

        <hr />

        <h3>Schedule Inline</h3>
        {!isLoaded && <p>Loading widget...</p>}
        {/* The widget will inject itself here */}
        <div
          id="appointment-widget-container"
          style={{ minHeight: '600px', border: '1px solid #eee' }}
        ></div>
      </div>
    </div>
  );
}

export default App;
