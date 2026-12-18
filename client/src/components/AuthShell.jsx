// Shared split-screen layout for the login and register pages
export default function AuthShell({ title, children }) {
  return (
    <div className="auth-wrap">
      <aside className="auth-art">
        <span className="float f1" aria-hidden="true">🧵</span>
        <span className="float f2" aria-hidden="true">🪡</span>
        <span className="float f3" aria-hidden="true">👔</span>
        <span className="float f4" aria-hidden="true">🧥</span>
        <h2>Every stitch,<br />on schedule.</h2>
        <p>Track alterations and stitching orders from the first measurement to the final delivery.</p>
        {/* A needle follows the wavy path while the thread dashes slide along it */}
        <svg className="thread-svg" viewBox="0 0 320 120" aria-hidden="true">
          <path id="seam" className="thread-path" d="M10 70 Q 50 20 90 70 T 170 70 T 250 70 T 310 70" />
          <g>
            <line x1="-14" y1="0" x2="14" y2="0" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <circle cx="-10" cy="0" r="2" fill="#1b2433" />
            <animateMotion dur="5s" repeatCount="indefinite" rotate="auto">
              <mpath href="#seam" />
            </animateMotion>
          </g>
        </svg>
      </aside>
      <section className="auth-form">
        <h1>{title}</h1>
        {children}
      </section>
    </div>
  );
}