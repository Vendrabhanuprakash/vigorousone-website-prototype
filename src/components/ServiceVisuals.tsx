interface ServiceVisualProps {
  serviceId: string;
}

/**
 * Crisp Swiss architectural blueprint schematics rendered on light paper (#FFFFFF)
 * using Carbon Ink (#0B0F14), Executive Cobalt (#0052CC), and Mineral Teal (#0F766E).
 */
export function ServiceVisual({ serviceId }: ServiceVisualProps) {
  switch (serviceId) {
    case 'cross-sector-business-solutions':
      return (
        <svg
          viewBox="0 0 440 280"
          className="w-full h-full max-h-[250px]"
          role="img"
          aria-label="Cross-sector architectural alignment matrix across industries and geographies"
        >
          {/* Architectural Grid Coordinates */}
          {[70, 140, 210].map((y) => (
            <line key={y} x1="40" y1={y} x2="400" y2={y} stroke="rgba(11,15,20,0.08)" strokeWidth="1" />
          ))}
          {[120, 220, 320].map((x) => (
            <line key={x} x1={x} y1="30" x2={x} y2="250" stroke="rgba(11,15,20,0.08)" strokeWidth="1" />
          ))}

          {/* Converging Cross-Sector Vector Flows */}
          <path d="M 70 80 L 200 140 L 70 200" fill="none" stroke="#0052CC" strokeWidth="2" />
          <path d="M 370 80 L 240 140 L 370 200" fill="none" stroke="#0F766E" strokeWidth="2" />
          <line x1="200" y1="140" x2="240" y2="140" stroke="#0B0F14" strokeWidth="2.5" />

          {/* Regional / Sector Waypoints */}
          {[
            { x: 70, y: 80, c: '#0052CC', label: 'AMER' },
            { x: 70, y: 200, c: '#0052CC', label: 'EMEA' },
            { x: 370, y: 80, c: '#0F766E', label: 'APAC' },
            { x: 370, y: 200, c: '#0F766E', label: 'GCC' },
          ].map((node) => (
            <g key={node.label}>
              <rect
                x={node.x - 24}
                y={node.y - 14}
                width="48"
                height="28"
                rx="4"
                fill="#FFFFFF"
                stroke={node.c}
                strokeWidth="1.6"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fill="#0B0F14"
                fontSize="10"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Single Unified Partner Core */}
          <rect x="172" y="114" width="96" height="52" rx="6" fill="#0B0F14" />
          <text
            x="220"
            y="138"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="700"
            fontFamily="Archivo, sans-serif"
          >
            ONE PARTNER
          </text>
          <text
            x="220"
            y="153"
            textAnchor="middle"
            fill="#14B8A6"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            CROSS-SECTOR
          </text>
        </svg>
      );

    case 'program-execution-outcome-assurance':
      return (
        <svg
          viewBox="0 0 440 280"
          className="w-full h-full max-h-[250px]"
          role="img"
          aria-label="Program execution milestone ledger and outcome assurance schematic"
        >
          {/* Baseline Execution Track */}
          {[70, 120, 170, 220].map((y, idx) => (
            <g key={y}>
              <text
                x="44"
                y={y + 4}
                fill="#475569"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                M0{idx + 1}
              </text>
              <line x1="78" y1={y} x2="396" y2={y} stroke="rgba(11,15,20,0.1)" strokeWidth="1.5" />
            </g>
          ))}

          {/* Gantt Execution Bars */}
          <rect x="86" y="58" width="110" height="24" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
          <rect x="150" y="108" width="128" height="24" rx="4" fill="#E6F0FF" stroke="#0052CC" strokeWidth="1.5" />
          <rect x="218" y="158" width="118" height="24" rx="4" fill="#CCFBF1" stroke="#0F766E" strokeWidth="1.5" />
          <rect x="276" y="208" width="116" height="24" rx="4" fill="#0B0F14" />

          {/* Governance Gate Vertical Line */}
          <line x1="336" y1="36" x2="336" y2="248" stroke="#0F766E" strokeWidth="1.8" strokeDasharray="4 4" />
          <text
            x="336"
            y="26"
            textAnchor="middle"
            fill="#0F766E"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            OUTCOME GATE
          </text>
          <text
            x="334"
            y="224"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            ASSURED RESULT
          </text>
        </svg>
      );

    case 'digital-ai-enabled-modernization':
      return (
        <svg
          viewBox="0 0 440 280"
          className="w-full h-full max-h-[250px]"
          role="img"
          aria-label="Layered digital and AI modernization architectural stack"
        >
          {/* Structured 3-Tier Architectural Stack */}
          {[
            { y: 48, title: 'CURATED AI & INTELLIGENCE LAYER', sub: 'Proven domain use cases', bg: '#0B0F14', fg: '#FFFFFF', border: '#0B0F14' },
            { y: 114, title: 'UNIFIED DIGITAL PLATFORMS', sub: 'Interoperable enterprise architecture', bg: '#E6F0FF', fg: '#0B0F14', border: '#0052CC' },
            { y: 180, title: 'LEGACY MODERNIZATION FOUNDATION', sub: 'Controlled operational transition', bg: '#FFFFFF', fg: '#0B0F14', border: '#CBD5E1' },
          ].map((tier) => (
            <g key={tier.title}>
              <rect
                x="64"
                y={tier.y}
                width="312"
                height="48"
                rx="6"
                fill={tier.bg}
                stroke={tier.border}
                strokeWidth="1.6"
              />
              <text
                x="84"
                y={tier.y + 21}
                fill={tier.fg}
                fontSize="10.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {tier.title}
              </text>
              <text
                x="84"
                y={tier.y + 36}
                fill={tier.bg === '#0B0F14' ? '#94A3B8' : '#475569'}
                fontSize="10.5"
                fontFamily="DM Sans, sans-serif"
              >
                {tier.sub}
              </text>
            </g>
          ))}

          {/* Vertical Bus Connectors */}
          <line x1="220" y1="96" x2="220" y2="114" stroke="#0052CC" strokeWidth="2" />
          <line x1="220" y1="162" x2="220" y2="180" stroke="#0F766E" strokeWidth="2" />
          <circle cx="352" cy="72" r="5" fill="#14B8A6" />
          <circle cx="352" cy="138" r="5" fill="#0052CC" />
          <circle cx="352" cy="204" r="5" fill="#0F766E" />
        </svg>
      );

    case 'collaborative-innovation-solution-building':
      return (
        <svg
          viewBox="0 0 440 280"
          className="w-full h-full max-h-[250px]"
          role="img"
          aria-label="Collaborative innovation and tailored solution building diagram"
        >
          {/* Three Input Disciplines */}
          {[
            { y: 54, label: 'Curated Experts' },
            { y: 124, label: 'Emerging Tech' },
            { y: 194, label: 'Proven Methods' },
          ].map((src) => (
            <g key={src.label}>
              <rect
                x="44"
                y={src.y}
                width="136"
                height="34"
                rx="4"
                fill="#FFFFFF"
                stroke="#0052CC"
                strokeWidth="1.5"
              />
              <text
                x="112"
                y={src.y + 21}
                textAnchor="middle"
                fill="#0B0F14"
                fontSize="11"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {src.label}
              </text>
              <line x1="180" y1={src.y + 17} x2="254" y2="141" stroke="#0F766E" strokeWidth="1.6" />
            </g>
          ))}

          {/* Co-Created Tailored Architecture Output */}
          <rect x="254" y="101" width="142" height="80" rx="6" fill="#0B0F14" />
          <text
            x="325"
            y="136"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="700"
            fontFamily="Archivo, sans-serif"
          >
            CO-CREATED
          </text>
          <text
            x="325"
            y="153"
            textAnchor="middle"
            fill="#14B8A6"
            fontSize="10"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            ARCHITECTURE
          </text>
        </svg>
      );

    case 'governance-risk-compliance':
    default:
      return (
        <svg
          viewBox="0 0 440 280"
          className="w-full h-full max-h-[250px]"
          role="img"
          aria-label="Governance, risk, and compliance architectural control ledger"
        >
          {/* Outer Structural Frame */}
          <rect x="48" y="42" width="344" height="196" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="48" y="42" width="344" height="36" rx="6" fill="#0B0F14" />
          <text
            x="70"
            y="64"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            GOVERNANCE &amp; CONTROL FRAMEWORK
          </text>

          {[
            { y: 102, title: 'Enterprise Risk Oversight', owner: 'Industry Leaders', color: '#0052CC' },
            { y: 150, title: 'Sector Regulatory Controls', owner: 'Domain Compliance', color: '#0F766E' },
            { y: 198, title: 'Transparent Accountability', owner: 'Single Partner', color: '#0B0F14' },
          ].map((row, idx) => (
            <g key={row.title}>
              <circle cx="74" cy={row.y} r="6" fill={row.color} />
              <text
                x="92"
                y={row.y + 4}
                fill="#0B0F14"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
              >
                {row.title}
              </text>
              <text
                x="372"
                y={row.y + 4}
                textAnchor="end"
                fill="#475569"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                {row.owner}
              </text>
              {idx < 2 && (
                <line x1="66" y1={row.y + 24} x2="374" y2={row.y + 24} stroke="rgba(11,15,20,0.08)" strokeWidth="1" />
              )}
            </g>
          ))}
        </svg>
      );
  }
}
