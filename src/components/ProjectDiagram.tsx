import type { ProjectItem } from '../data/portfolioData';

export function ProjectDiagram({ type }: { type: ProjectItem['diagramType'] }) {
  if (type === 'nestjs') {
    return (
      <svg viewBox="0 0 420 92" className="h-20 w-full text-sand" role="img" aria-label="NestJS API to MongoDB Atlas architecture diagram">
        <rect x="8" y="22" width="112" height="48" fill="#11110f" stroke="#3c3c34" />
        <text x="64" y="43" textAnchor="middle" fill="#f0efe9" fontSize="10" fontFamily="DM Mono, monospace">Admin / Client</text>
        <text x="64" y="58" textAnchor="middle" fill="#a7a69d" fontSize="9" fontFamily="DM Mono, monospace">Auth + /api</text>
        <line x1="120" y1="46" x2="154" y2="46" stroke="#c87d4b" strokeWidth="1.5" />
        <rect x="154" y="22" width="112" height="48" fill="#11110f" stroke="#c87d4b" />
        <text x="210" y="43" textAnchor="middle" fill="#d4a96a" fontSize="10" fontFamily="DM Mono, monospace">NestJS Core</text>
        <text x="210" y="58" textAnchor="middle" fill="#a7a69d" fontSize="9" fontFamily="DM Mono, monospace">Guards &amp; DTOs</text>
        <line x1="266" y1="46" x2="300" y2="46" stroke="#c87d4b" strokeWidth="1.5" />
        <rect x="300" y="22" width="112" height="48" fill="#11110f" stroke="#3c3c34" />
        <text x="356" y="43" textAnchor="middle" fill="#f0efe9" fontSize="10" fontFamily="DM Mono, monospace">MongoDB Atlas</text>
        <text x="356" y="58" textAnchor="middle" fill="#a7a69d" fontSize="9" fontFamily="DM Mono, monospace">Collections</text>
      </svg>
    );
  }

  if (type === 'sar') {
    return (
      <svg viewBox="0 0 420 92" className="h-20 w-full text-sand" role="img" aria-label="Sentinel-1 SAR and DEM geospatial pipeline diagram">
        <rect x="8" y="16" width="118" height="26" fill="#11110f" stroke="#3c3c34" />
        <text x="67" y="33" textAnchor="middle" fill="#f0efe9" fontSize="9.5" fontFamily="DM Mono, monospace">Sentinel-1 SAR</text>
        <rect x="8" y="50" width="118" height="26" fill="#11110f" stroke="#3c3c34" />
        <text x="67" y="67" textAnchor="middle" fill="#f0efe9" fontSize="9.5" fontFamily="DM Mono, monospace">DEM + OSM Layers</text>
        <line x1="126" y1="29" x2="162" y2="46" stroke="#d4a96a" strokeWidth="1.3" />
        <line x1="126" y1="63" x2="162" y2="46" stroke="#d4a96a" strokeWidth="1.3" />
        <rect x="162" y="22" width="122" height="48" fill="#11110f" stroke="#d4a96a" />
        <text x="223" y="43" textAnchor="middle" fill="#d4a96a" fontSize="9.5" fontFamily="DM Mono, monospace">HAND · TWI · Flow</text>
        <text x="223" y="58" textAnchor="middle" fill="#a7a69d" fontSize="8.5" fontFamily="DM Mono, monospace">Whitebox / Rasterio</text>
        <line x1="284" y1="46" x2="314" y2="46" stroke="#c87d4b" strokeWidth="1.5" />
        <rect x="314" y="22" width="98" height="48" fill="#11110f" stroke="#c87d4b" />
        <text x="363" y="49" textAnchor="middle" fill="#f0efe9" fontSize="9.5" fontFamily="DM Mono, monospace">Exposure Map</text>
      </svg>
    );
  }

  if (type === 'fullstack') {
    return (
      <svg viewBox="0 0 420 92" className="h-20 w-full text-sand" role="img" aria-label="Frontend, API, PostgreSQL, and CI/CD workflow diagram">
        <rect x="8" y="22" width="92" height="48" fill="#11110f" stroke="#3c3c34" />
        <text x="54" y="49" textAnchor="middle" fill="#f0efe9" fontSize="10" fontFamily="DM Mono, monospace">Frontend</text>
        <line x1="100" y1="46" x2="124" y2="46" stroke="#c87d4b" strokeWidth="1.5" />
        <rect x="124" y="22" width="94" height="48" fill="#11110f" stroke="#d4a96a" />
        <text x="171" y="49" textAnchor="middle" fill="#d4a96a" fontSize="10" fontFamily="DM Mono, monospace">Backend API</text>
        <line x1="218" y1="46" x2="242" y2="46" stroke="#c87d4b" strokeWidth="1.5" />
        <rect x="242" y="22" width="84" height="48" fill="#11110f" stroke="#3c3c34" />
        <text x="284" y="49" textAnchor="middle" fill="#f0efe9" fontSize="10" fontFamily="DM Mono, monospace">PostgreSQL</text>
        <rect x="340" y="22" width="72" height="48" fill="#11110f" stroke="#c87d4b" strokeDasharray="3 2" />
        <text x="376" y="49" textAnchor="middle" fill="#c87d4b" fontSize="9.5" fontFamily="DM Mono, monospace">CI / CD</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 92" className="h-20 w-full text-sand" role="img" aria-label="Low-dose CT reconstruction pipeline diagram">
      <rect x="8" y="22" width="108" height="48" fill="#11110f" stroke="#3c3c34" />
      <text x="62" y="49" textAnchor="middle" fill="#f0efe9" fontSize="10" fontFamily="DM Mono, monospace">Low-Dose CT</text>
      <line x1="116" y1="46" x2="148" y2="46" stroke="#c87d4b" strokeWidth="1.5" />
      <rect x="148" y="22" width="132" height="48" fill="#11110f" stroke="#d4a96a" />
      <text x="214" y="43" textAnchor="middle" fill="#d4a96a" fontSize="9.5" fontFamily="DM Mono, monospace">RED / ED / DnCNN</text>
      <text x="214" y="58" textAnchor="middle" fill="#a7a69d" fontSize="8.5" fontFamily="DM Mono, monospace">Reconstruction Losses</text>
      <line x1="280" y1="46" x2="312" y2="46" stroke="#c87d4b" strokeWidth="1.5" />
      <rect x="312" y="22" width="100" height="48" fill="#11110f" stroke="#3c3c34" />
      <text x="362" y="49" textAnchor="middle" fill="#f0efe9" fontSize="10" fontFamily="DM Mono, monospace">SSIM Eval</text>
    </svg>
  );
}
