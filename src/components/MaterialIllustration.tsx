import type { MaterialVisualKind } from '../types/store';

interface MaterialIllustrationProps {
  kind: MaterialVisualKind;
  className?: string;
}

export function MaterialIllustration({ kind, className = '' }: MaterialIllustrationProps) {
  switch (kind) {
    case 'plaster_bag':
      return (
        <svg
          viewBox="0 0 320 240"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Схема упаковки гипсовой штукатурки 30 кг"
        >
          <rect width="320" height="240" fill="#F4F5F4" />
          <g transform="translate(86, 26)">
            <rect x="8" y="8" width="136" height="176" rx="4" fill="#E3E5E3" />
            <rect x="0" y="0" width="136" height="176" rx="4" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
            <rect x="0" y="0" width="136" height="42" rx="4" fill="#1B5E3F" />
            <rect x="0" y="34" width="136" height="8" fill="#1B5E3F" />
            <rect x="16" y="60" width="104" height="10" rx="2" fill="#161A1D" />
            <rect x="16" y="78" width="76" height="6" rx="2" fill="#9CA3AF" />
            <line x1="16" y1="104" x2="120" y2="104" stroke="#E5E7EB" strokeWidth="1.5" />
            <rect x="16" y="118" width="44" height="32" rx="2" fill="#F4F5F4" stroke="#D1D5DB" />
            <text x="38" y="139" textAnchor="middle" fill="#161A1D" fontSize="13" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
              30 KG
            </text>
            <path d="M76 146 L118 146 M76 134 L108 134 M76 122 L114 122" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'acoustic_wool':
      return (
        <svg
          viewBox="0 0 320 240"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Изометрический разрез акустической плиты"
        >
          <rect width="320" height="240" fill="#F4F5F4" />
          <g transform="translate(52, 46)">
            <polygon points="18,92 162,48 214,76 70,120" fill="#D7CFC2" stroke="#9E9382" strokeWidth="1.2" />
            <polygon points="18,92 70,120 70,148 18,120" fill="#BFB5A6" stroke="#9E9382" strokeWidth="1.2" />
            <polygon points="70,120 214,76 214,104 70,148" fill="#C9C0B2" stroke="#9E9382" strokeWidth="1.2" />
            <polygon points="18,52 162,8 214,36 70,80" fill="#EAE5DC" stroke="#A69B8B" strokeWidth="1.2" />
            <polygon points="18,52 70,80 70,108 18,80" fill="#CFC6B8" stroke="#A69B8B" strokeWidth="1.2" />
            <polygon points="70,80 214,36 214,64 70,108" fill="#DDD5C9" stroke="#A69B8B" strokeWidth="1.2" />
            <line x1="18" y1="52" x2="18" y2="14" stroke="#1B5E3F" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="214" y1="36" x2="214" y2="0" stroke="#1B5E3F" strokeWidth="1.2" strokeDasharray="3 3" />
            <text x="116" y="18" textAnchor="middle" fill="#1B5E3F" fontSize="11" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
              1000 × 600 × 50 mm
            </text>
          </g>
        </svg>
      );

    case 'clinker_brick':
      return (
        <svg
          viewBox="0 0 320 240"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Схема кладки клинкерной фасадной плитки"
        >
          <rect width="320" height="240" fill="#F4F5F4" />
          <g transform="translate(46, 48)">
            <rect x="0" y="0" width="108" height="32" rx="1.5" fill="#9D8C7D" />
            <rect x="116" y="0" width="112" height="32" rx="1.5" fill="#8C7B6D" />
            <rect x="0" y="40" width="52" height="32" rx="1.5" fill="#857466" />
            <rect x="60" y="40" width="108" height="32" rx="1.5" fill="#A69586" />
            <rect x="176" y="40" width="52" height="32" rx="1.5" fill="#938273" />
            <rect x="0" y="80" width="108" height="32" rx="1.5" fill="#A19081" />
            <rect x="116" y="80" width="112" height="32" rx="1.5" fill="#8E7D6F" />
            <rect x="0" y="120" width="52" height="32" rx="1.5" fill="#9A897A" />
            <rect x="60" y="120" width="108" height="32" rx="1.5" fill="#867567" />
            <rect x="176" y="120" width="52" height="32" rx="1.5" fill="#A39283" />
          </g>
        </svg>
      );

    case 'flush_door':
      return (
        <svg
          viewBox="0 0 320 240"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Архитектурный чертёж двери скрытого монтажа"
        >
          <rect width="320" height="240" fill="#F4F5F4" />
          <g transform="translate(96, 22)">
            <rect x="0" y="0" width="128" height="196" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="8" y="6" width="112" height="190" fill="#FFFFFF" stroke="#374151" strokeWidth="1.5" />
            <line x1="8" y1="6" x2="120" y2="196" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />
            <rect x="102" y="102" width="12" height="4" rx="1" fill="#161A1D" />
            <circle cx="105" cy="112" r="2.5" fill="#6B7280" />
            <rect x="4" y="32" width="4" height="14" fill="#1B5E3F" />
            <rect x="4" y="148" width="4" height="14" fill="#1B5E3F" />
            <text x="64" y="180" textAnchor="middle" fill="#6B7280" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              2100 × 800
            </text>
          </g>
        </svg>
      );

    case 'granite_sink':
      return (
        <svg
          viewBox="0 0 320 240"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="План гранитной кухонной мойки подстольного монтажа"
        >
          <rect width="320" height="240" fill="#F4F5F4" />
          <g transform="translate(64, 42)">
            <rect x="0" y="0" width="192" height="156" rx="10" fill="#D6D3CD" stroke="#9CA3AF" strokeWidth="1.5" />
            <rect x="14" y="14" width="164" height="128" rx="8" fill="#57534E" />
            <rect x="22" y="22" width="148" height="112" rx="6" fill="#44403C" />
            <circle cx="96" cy="78" r="14" fill="#D1D5DB" stroke="#292524" strokeWidth="2" />
            <circle cx="96" cy="78" r="5" fill="#292524" />
            <rect x="86" y="28" width="20" height="6" rx="2" fill="#A8A29E" />
            <text x="96" y="149" textAnchor="middle" fill="#57534E" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              SILGRANIT 530 × 460
            </text>
          </g>
        </svg>
      );

    case 'track_light':
      return (
        <svg
          viewBox="0 0 320 240"
          className={`w-full h-full ${className}`}
          role="img"
          aria-label="Схема магнитного трекового шинопровода"
        >
          <rect width="320" height="240" fill="#F4F5F4" />
          <g transform="translate(36, 76)">
            <rect x="0" y="0" width="248" height="24" rx="2" fill="#1F2937" />
            <rect x="8" y="7" width="232" height="10" fill="#111827" />
            <rect x="24" y="20" width="56" height="16" rx="1.5" fill="#111827" stroke="#374151" />
            <rect x="28" y="34" width="48" height="3" fill="#FDE68A" />
            <rect x="100" y="20" width="56" height="16" rx="1.5" fill="#111827" stroke="#374151" />
            <rect x="104" y="34" width="48" height="3" fill="#FDE68A" />
            <g transform="translate(184, 20)">
              <rect x="8" y="0" width="10" height="12" fill="#374151" />
              <rect x="0" y="12" width="26" height="34" rx="2" fill="#111827" />
              <ellipse cx="13" cy="46" rx="10" ry="3" fill="#FDE68A" />
            </g>
            <text x="124" y="88" textAnchor="middle" fill="#4B5563" fontSize="10" fontFamily="IBM Plex Mono, monospace">
              48V MAGNETIC TRACK · 2000 MM
            </text>
          </g>
        </svg>
      );
  }
}
