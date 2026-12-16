// Text sizes are in `em`, which scale with the scene (see Scene.jsx).
export const Title = ({ size = '2.1em', className = '', children }) => (
  <h2 className={`m-0 font-heading leading-[.95] ${className}`} style={{ fontSize: `max(8px, ${size})` }}>{children}</h2>
);
export const Small = ({ children }) => (
  <small className="text-[length:max(6px,1em)] tracking-[.03em] opacity-85">{children}</small>
);
export const Text = ({ children, className = '' }) => (
  <p className={`m-0 text-[length:max(6.5px,1.15em)] leading-[1.3] ${className}`}>{children}</p>
);
