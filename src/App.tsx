import React, { useState, useEffect } from 'react';
import { 
  Tv, Sparkles, ArrowRight, Zap, CheckCircle 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Screen {
  id: string;
  size: '65"' | '75"';
  name: string;
  resolution: string;
  brightness: string;
  refreshRate: string;
  panelType: string;
  dailyFootprint: string;
  corridors: string[];
  basePricePerDay: number;
}

const E3DI_SCREENS: Screen[] = [
  {
    id: 'e3di-65',
    size: '65"',
    name: 'E3Di Commercial Ultra-65',
    resolution: '3840 x 2160 (UHD 4K)',
    brightness: '2,500 Nits (High-Visibility)',
    refreshRate: '120 Hz',
    panelType: 'Direct LED Backlight',
    dailyFootprint: '45K+ Impressions',
    corridors: ['Hyderabad Main Corridor', 'Vijayawada Premium Hub', 'Bangalore Tech Park Link'],
    basePricePerDay: 1800
  },
  {
    id: 'e3di-75',
    size: '75"',
    name: 'E3Di Commercial Grand-75',
    resolution: '3840 x 2160 (UHD 4K)',
    brightness: '3,200 Nits (Ultra-Bright Display)',
    refreshRate: '120 Hz',
    panelType: 'Quantum Dot Commercial LED',
    dailyFootprint: '75K+ Impressions',
    corridors: ['Mumbai Express Link', 'Hyderabad premium Corridor', 'Bangalore High-Street Grid'],
    basePricePerDay: 2600
  }
];

export default function App() {
  const [selectedScreenId, setSelectedScreenId] = useState<string>('e3di-65');
  const [screensCount, setScreensCount] = useState<number>(3);
  const [campaignDays, setCampaignDays] = useState<number>(7);
  const [loopFrequency, setLoopFrequency] = useState<number>(60); // loops per hour
  const [showCheckout, setShowCheckout] = useState<boolean>(false);
  const [companyName, setCompanyName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [bookingFinished, setBookingFinished] = useState<boolean>(false);
  const [logTicker, setLogTicker] = useState<string[]>([]);

  const selectedScreen = E3DI_SCREENS.find(s => s.id === selectedScreenId) || E3DI_SCREENS[0];

  // Calculate pricing proposal
  const calculateTotal = () => {
    const base = selectedScreen.basePricePerDay * screensCount * campaignDays;
    const frequencyMultiplier = loopFrequency / 30; // 30 loops is base freq
    return Math.floor(base * frequencyMultiplier);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !contactEmail) return;

    setBookingFinished(true);
    // Celebrate with luxury gold and silver confetti
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#EAC516', '#ffffff', '#8E929E']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#EAC516', '#ffffff', '#8E929E']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  // Mock Active Telemetry feed
  useEffect(() => {
    const screensLog = [
      '⚡ E3Di Controller Online (Port 5002)',
      '🖥️ Frame Buffer verified at UHD 4K Resolution',
      '💎 Commercial panel state: Operational',
      '🌡️ Sensor diagnostics normal (34°C)',
      '🔄 Active playlist synced with Main Cloud',
      '📡 High-brightness sensor tuned to Ambient light'
    ];
    setLogTicker(screensLog);

    const interval = setInterval(() => {
      const logs = [
        `🔄 Loop completed on E3Di-${selectedScreen.size} device #${Math.floor(Math.random() * 5 + 1)}`,
        `📈 Telemetry logged: ${Math.floor(Math.random() * 200 + 400)} nits output updated`,
        '✅ Content check: aspect ratio matched',
        '📊 Diagnostics: Frame rate stable at 120Hz'
      ];
      setLogTicker(prev => [logs[Math.floor(Math.random() * logs.length)], ...prev.slice(0, 5)]);
    }, 4500);

    return () => clearInterval(interval);
  }, [selectedScreenId, selectedScreen.size]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#050508' }}>
      
      {/* ── HEADER ── */}
      <header style={{ borderBottom: '1px solid var(--border-color)', padding: '1.5rem 2rem', background: 'rgba(5, 5, 8, 0.85)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.75rem', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img src="/E3Di Logo.JPG" alt="E3Di Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#fff', margin: 0, letterSpacing: '-0.025em' }}>
                E3<span style={{ color: 'var(--accent-color)' }}>Di</span>
              </h1>
              <p style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-muted)' }}>
                Express Elevate Engage
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <nav style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="#showroom" style={{ textDecoration: 'none', color: '#fff', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Showroom</a>
              <a href="#planner" style={{ textDecoration: 'none', color: '#fff', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Calculator</a>
              <a href="#telemetry" style={{ textDecoration: 'none', color: '#fff', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tech Logs</a>
            </nav>
            <a 
              href="#planner"
              style={{
                background: 'linear-gradient(135deg, #EAC516, #F5D320)',
                color: '#050508',
                padding: '0.65rem 1.25rem',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                textDecoration: 'none',
                boxShadow: '0 4px 14px rgba(234, 197, 22, 0.25)',
                transition: 'all 0.2s'
              }}
            >
              Book Screens
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO SECTION ── */}
      <section style={{ position: 'relative', padding: '6rem 2rem 4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', overflow: 'hidden' }}>
        {/* Glow backdrop */}
        <div style={{ position: 'absolute', top: '10%', width: '40rem', height: '40rem', borderRadius: '50%', background: 'radial-gradient(circle, rgba(234,197,22,0.05) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0, pointerEvents: 'none' }} />
        
        <div style={{ maxWidth: '800px', position: 'relative', zIndex: 1 }} className="animate-fade-in">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.5rem 1.25rem', borderRadius: '2rem', marginBottom: '2rem' }}>
            <Sparkles size={14} style={{ color: 'var(--accent-color)' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent-color)' }}>
              Next-Gen DOOH Advertising
            </span>
          </div>
          
          <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '3.5rem', fontWeight: 700, color: '#fff', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Interactive Digital Screens
          </h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Command premium attention with E3Di's 65-inch and 75-inch ultra-high-definition digital billboard nodes, built for absolute exposure.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a 
              href="#showroom"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#fff',
                padding: '0.9rem 2rem',
                borderRadius: '0.75rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                textDecoration: 'none',
                transition: 'all 0.2s'
              }}
            >
              Explore Showroom
            </a>
            <a 
              href="#planner"
              style={{
                background: 'linear-gradient(135deg, #EAC516, #F5D320)',
                color: '#050508',
                padding: '0.9rem 2.2rem',
                borderRadius: '0.75rem',
                fontSize: '0.8rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(234, 197, 22, 0.3)',
                transition: 'all 0.2s'
              }}
            >
              Configure proposal
            </a>
          </div>
        </div>
      </section>

      {/* ── SHOWROOM SECTION ── */}
      <section id="showroom" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent-color)', letterSpacing: '0.2em' }}>Model Catalog</span>
            <h3 style={{ fontSize: '1.85rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.025em', marginTop: '0.25rem' }}>Curated Screen Configurations</h3>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.35rem', borderRadius: '0.75rem' }}>
            {E3DI_SCREENS.map(screen => (
              <button
                key={screen.id}
                onClick={() => setSelectedScreenId(screen.id)}
                style={{
                  background: selectedScreenId === screen.id ? 'var(--accent-color)' : 'transparent',
                  color: selectedScreenId === screen.id ? '#050508' : '#fff',
                  border: 'none',
                  padding: '0.5rem 1.25rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {screen.size} Display
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Display Layout */}
        <div className="showroom-grid">
          
          {/* Screen Visual Mockup */}
          <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '2rem', padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 12, left: 12, padding: '0.35rem 0.75rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '0.5rem', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              Interactive Visual foot-print
            </div>
            
            {/* Screen Frame Mockup */}
            <div 
              style={{ 
                width: selectedScreen.size === '65"' ? '280px' : '320px', 
                height: selectedScreen.size === '65"' ? '460px' : '540px',
                background: '#0B0D13',
                border: '12px solid #1A1D26',
                borderRadius: '1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 40px rgba(234, 197, 22, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '1rem',
                position: 'relative',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Screen Content Mock */}
              <div style={{ flex: 1, borderRadius: '0.5rem', background: 'linear-gradient(180deg, #131722 0%, #080A0F 100%)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 20%, rgba(234, 197, 22, 0.1) 0%, transparent 60%)' }} />
                <Tv size={42} style={{ color: 'var(--accent-color)', marginBottom: '1rem', zIndex: 1 }} />
                <h4 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#fff', zIndex: 1, margin: 0 }}>
                  E3<span style={{ color: 'var(--accent-color)' }}>Di</span> {selectedScreen.size}
                </h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--accent-color)', zIndex: 1, fontWeight: 700, marginTop: '0.25rem' }}>
                  {selectedScreen.brightness}
                </p>
                <div style={{ position: 'absolute', bottom: '1rem', width: '100%', padding: '0 1rem', display: 'flex', justifyContent: 'center' }}>
                  <span style={{ fontSize: '0.55rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>E3DI NETWORK NODE</span>
                </div>
              </div>
            </div>

            {/* Stand */}
            <div style={{ width: '40px', height: '30px', background: '#12151D', borderLeft: '2px solid rgba(255,255,255,0.1)', borderRight: '2px solid rgba(255,255,255,0.1)' }} />
            <div style={{ width: '160px', height: '10px', background: '#1A1D26', borderRadius: '5px' }} />
          </div>

          {/* Specifications Info */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.85rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.02em' }}>
                {selectedScreen.name}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', lineHeight: 1.6 }}>
                Expertly calibrated display optimized for premium mall corridors, high-visibility storefronts, and elite transit lobbies.
              </p>
            </div>

            {/* Tech details grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {[
                { label: 'Display Size', value: selectedScreen.size },
                { label: 'UHD Resolution', value: selectedScreen.resolution },
                { label: 'Brightness output', value: selectedScreen.brightness },
                { label: 'Refreshrate speed', value: selectedScreen.refreshRate },
                { label: 'Daily footprint', value: selectedScreen.dailyFootprint },
                { label: 'Panel backlight', value: selectedScreen.panelType }
              ].map(spec => (
                <div key={spec.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.6rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>{spec.label}</span>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginTop: '0.15rem' }}>{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Corridor List */}
            <div>
              <h4 style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent-color)', marginBottom: '0.75rem' }}>Active Installation Corridors</h4>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {selectedScreen.corridors.map(c => (
                  <span key={c} style={{ fontSize: '0.75rem', fontWeight: 700, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: '0.4rem 0.75rem', borderRadius: '0.5rem', color: 'var(--text-muted)' }}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── INTERACTIVE CALCULATOR SECTION ── */}
      <section id="planner" style={{ padding: '6rem 2rem', background: '#090A0F', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent-color)', letterSpacing: '0.2em' }}>Enterprise Tool</span>
            <h3 style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.025em', marginTop: '0.25rem' }}>Campaign Proposal Estimator</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Calculate real-time pricing plans based on your selected display node parameters.</p>
          </div>

          <div className="calculator-grid">
            
            {/* Form configuration parameters */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* 1. Screen size selection */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#fff' }}>Select Screen Model Size</span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  {E3DI_SCREENS.map(screen => (
                    <div 
                      key={screen.id}
                      onClick={() => setSelectedScreenId(screen.id)}
                      style={{
                        padding: '1.5rem',
                        background: selectedScreenId === screen.id ? 'rgba(234, 197, 22, 0.04)' : 'rgba(255,255,255,0.01)',
                        border: selectedScreenId === screen.id ? '2px solid var(--accent-color)' : '1px solid var(--border-color)',
                        borderRadius: '1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#fff' }}>{screen.size}</span>
                        <div style={{ width: '1rem', height: '1rem', borderRadius: '50%', border: '2px solid var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {selectedScreenId === screen.id && <div style={{ width: '0.5rem', height: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--accent-color)' }} />}
                        </div>
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>{screen.name}</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--accent-color)', fontWeight: 900 }}>₹{screen.basePricePerDay}/day per screen</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Range controls */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Screens count */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#fff' }}>Number of Screens</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 900, color: 'var(--accent-color)' }}>{screensCount} Screens</span>
                  </div>
                  <input 
                    type="range" 
                    min={1} 
                    max={15} 
                    value={screensCount}
                    onChange={(e) => setScreensCount(Number(e.target.value))}
                    style={{ accentColor: 'var(--accent-color)', width: '100%', height: '4px', cursor: 'pointer' }}
                  />
                </div>

                {/* Days */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#fff' }}>Campaign Duration</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 900, color: 'var(--accent-color)' }}>{campaignDays} Days</span>
                  </div>
                  <input 
                    type="range" 
                    min={1} 
                    max={60} 
                    value={campaignDays}
                    onChange={(e) => setCampaignDays(Number(e.target.value))}
                    style={{ accentColor: 'var(--accent-color)', width: '100%', height: '4px', cursor: 'pointer' }}
                  />
                </div>

                {/* Frequency */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: '#fff' }}>Hourly Loop Frequency</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 900, color: 'var(--accent-color)' }}>{loopFrequency} Loops/hr</span>
                  </div>
                  <input 
                    type="range" 
                    min={10} 
                    max={120} 
                    step={10}
                    value={loopFrequency}
                    onChange={(e) => setLoopFrequency(Number(e.target.value))}
                    style={{ accentColor: 'var(--accent-color)', width: '100%', height: '4px', cursor: 'pointer' }}
                  />
                </div>

              </div>

            </div>

            {/* Proposal display panel */}
            <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '2rem', padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              
              <div>
                <span style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Interactive Proposal summary</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginTop: '1.5rem' }}>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Selected hardware model</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>E3Di {selectedScreen.size} display node</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Active screen targets</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>{screensCount} units configured</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total scheduled runtime</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>{campaignDays} full calendar days</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target Loop density</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>{loopFrequency} loops per hour</span>
                  </div>

                </div>
              </div>

              {/* Total display & checkout trigger */}
              <div style={{ marginTop: '2.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Estimated Proposal</span>
                  <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--accent-color)' }}>₹{calculateTotal().toLocaleString()}</span>
                </div>

                {!showCheckout ? (
                  <button
                    onClick={() => setShowCheckout(true)}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #EAC516, #F5D320)',
                      color: '#050508',
                      padding: '1rem',
                      borderRadius: '0.75rem',
                      border: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 900,
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      boxShadow: '0 4px 15px rgba(234,29,22,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <span>Proceed to booking request</span>
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <div style={{ transition: 'all 0.3s' }}>
                    {!bookingFinished ? (
                      <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input 
                          type="text" 
                          placeholder="Your Company Name" 
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none', color: '#fff', fontSize: '0.85rem' }}
                        />
                        <input 
                          type="email" 
                          placeholder="Contact Email Address" 
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          style={{ width: '100%', padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '0.5rem', outline: 'none', color: '#fff', fontSize: '0.85rem' }}
                        />
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            type="button"
                            onClick={() => setShowCheckout(false)}
                            style={{ flex: 0.5, padding: '0.8rem', background: 'transparent', border: '1px solid var(--border-color)', color: '#fff', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            style={{ flex: 1, padding: '0.8rem', background: 'var(--accent-color)', border: 'none', color: '#050508', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: 900, textTransform: 'uppercase', cursor: 'pointer' }}
                          >
                            Submit Proposal
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div style={{ textAlign: 'center', padding: '1.5rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', background: 'rgba(234,197,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)' }}>
                          <CheckCircle size={20} style={{ margin: 'auto' }} />
                        </div>
                        <h4 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#fff' }}>Proposal Request Submitted</h4>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>We have sent a copy of this quote to {contactEmail}. Our E3Di media planner team will contact you shortly.</p>
                      </div>
                    )}
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ── TECHNICAL TELEMETRY LOGS ── */}
      <section id="telemetry" style={{ padding: '5rem 2rem', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '2rem', padding: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.5rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={18} style={{ color: 'var(--accent-color)' }} />
                <span>E3Di Active Controller Telemetry Logs</span>
              </h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Live state updates from operational display nodes</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', padding: '0.35rem 0.75rem', borderRadius: '0.5rem' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10B981', animation: 'pulse 1.5s infinite' }} />
              <span style={{ fontSize: '0.65rem', fontWeight: 900, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Nodes Status: Connected</span>
            </div>
          </div>

          {/* Logs terminal box */}
          <div style={{ background: '#030305', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '1rem', padding: '1.5rem', fontFamily: 'monospace', fontSize: '0.75rem', color: '#8E929E', display: 'flex', flexDirection: 'column', gap: '0.5rem', minHeight: '180px' }}>
            {logTicker.map((log, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '1rem', opacity: idx === 0 ? 1 : 0.6 }}>
                <span style={{ color: 'var(--accent-color)', flexShrink: 0 }}>[{new Date().toLocaleTimeString()}]</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '3rem 2rem', background: '#050508', marginTop: 'auto' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '2rem', height: '2rem', borderRadius: '0.5rem', overflow: 'hidden' }}>
              <img src="/E3Di Logo.JPG" alt="E3Di Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <span style={{ fontSize: '1rem', fontWeight: 900, color: '#fff' }}>E3Di</span>
              <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>© {new Date().getFullYear()} E3Di. All rights reserved.</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>Privacy Policy</a>
            <a href="#" style={{ textDecoration: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
