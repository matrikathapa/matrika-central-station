const StationCanopy = () => (
  <svg
    className="station-canopy"
    viewBox="0 0 1600 460"
    preserveAspectRatio="xMidYMin meet"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="canopy-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a9cbd7" stopOpacity=".78" />
        <stop offset=".55" stopColor="#d4e4e6" stopOpacity=".62" />
        <stop offset="1" stopColor="#f2e8d2" stopOpacity=".3" />
      </linearGradient>
      <radialGradient id="canopy-daylight" cx="50%" cy="8%" r="88%">
        <stop offset="0" stopColor="#fff8d9" stopOpacity=".34" />
        <stop offset=".55" stopColor="#f7f4e8" stopOpacity=".14" />
        <stop offset="1" stopColor="#f2e8d2" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="glass-panel-cool" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#b9d5df" stopOpacity=".8" />
        <stop offset=".52" stopColor="#c2dce2" stopOpacity=".62" />
        <stop offset="1" stopColor="#f4f1e6" stopOpacity=".38" />
      </linearGradient>
      <linearGradient id="glass-panel-warm" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff4d2" stopOpacity=".62" />
        <stop offset="1" stopColor="#eee6d3" stopOpacity=".36" />
      </linearGradient>
      <linearGradient id="iron-rib" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#193a34" />
        <stop offset=".5" stopColor="#315246" />
        <stop offset="1" stopColor="#193a34" />
      </linearGradient>
      <clipPath id="vault-glazing">
        <path d="M100 0H1500V284Q800 -88 100 284Z" />
      </clipPath>
    </defs>

    {/* Continuous glazed vault: all ribs spring from the same supported eaves. */}
    <path d="M100 0H1500V284Q800 -88 100 284Z" fill="url(#canopy-glass)" />
    <path d="M100 0H1500V284Q800 -88 100 284Z" fill="url(#canopy-daylight)" />

    <g clipPath="url(#vault-glazing)">
      {/* Pale glass bays sit between ribs and follow the same arch profile. */}
      <path d="M100 284Q800 -88 1500 284Q800 -128 100 284Z" fill="url(#glass-panel-cool)" />
      <path d="M100 284Q800 -128 1500 284Q800 -168 100 284Z" fill="url(#glass-panel-warm)" />
      <path d="M100 284Q800 -168 1500 284Q800 -208 100 284Z" fill="url(#glass-panel-cool)" />
      <path d="M100 284Q800 -208 1500 284Q800 -248 100 284Z" fill="url(#glass-panel-warm)" />

      {/* Delicate glass mullions divide the skylight bays. */}
      <g fill="none" stroke="#668891" strokeOpacity=".62" strokeWidth="1.5">
        <path d="M200 0V340M300 0V340M400 0V340M500 0V340M600 0V340M700 0V340M800 0V340M900 0V340M1000 0V340M1100 0V340M1200 0V340M1300 0V340M1400 0V340" />
      </g>

      {/* The primary arch and four evenly weighted iron ribs support the glazing. */}
      <g fill="none" strokeLinecap="round">
        <path d="M100 284Q800 -88 1500 284" stroke="url(#iron-rib)" strokeWidth="12" />
        <path d="M100 284Q800 -128 1500 284" stroke="#25483c" strokeWidth="7" />
        <path d="M100 284Q800 -168 1500 284" stroke="#315246" strokeWidth="7" />
        <path d="M100 284Q800 -208 1500 284" stroke="#25483c" strokeWidth="7" />
        <path d="M100 284Q800 -248 1500 284" stroke="#315246" strokeWidth="7" />
        <path d="M100 284Q800 -88 1500 284" stroke="#d2b576" strokeOpacity=".66" strokeWidth="1.6" />
      </g>
    </g>

    {/* Open side piers rise directly into the vault spring points. */}
    <g fill="none" stroke="url(#iron-rib)" strokeLinecap="round" strokeLinejoin="round">
      <path d="M100 284V415M1500 284V415" strokeWidth="12" />
      <path d="M82 291H118M1482 291H1518" strokeWidth="7" />
      <path d="M88 301H112M1488 301H1512" stroke="#b08d4c" strokeWidth="2" />
    </g>
    <g fill="#24463a" stroke="#b08d4c" strokeOpacity=".72" strokeWidth="1.5">
      <path d="M84 281H116V296H84Z" />
      <path d="M1484 281H1516V296H1484Z" />
    </g>
  </svg>
);

export default StationCanopy;
