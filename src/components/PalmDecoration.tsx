export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.15" />
      <circle cx="24" cy="11.5" r="2.2" stroke="hsl(var(--earth-warm))" strokeOpacity="0.7" strokeWidth="1.1" />
      <path
        d="M17.2 27.5C17 22.5 17.6 18 18 14.5"
        stroke="hsl(var(--accent-primary))"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M18 14.5C14.5 11.5 10.5 11.8 8 14.2C11.2 14.5 14.8 14.8 18 14.5Z"
        fill="hsl(var(--accent-primary))"
      />
      <path
        d="M18 14.5C21.5 11.5 25.5 11.8 28 14.2C24.8 14.5 21.2 14.8 18 14.5Z"
        fill="hsl(var(--accent-primary))"
      />
      <path
        d="M18 14.5C15.5 9.8 12.2 8.2 9.5 8.8C12.8 10.3 15.6 12.2 18 14.5Z"
        fill="hsl(var(--accent-primary))"
        fillOpacity="0.82"
      />
      <path
        d="M18 14.5C20.5 9.8 23.8 8.2 26.5 8.8C23.2 10.3 20.4 12.2 18 14.5Z"
        fill="hsl(var(--accent-primary))"
        fillOpacity="0.82"
      />
      <path
        d="M10.5 27.5C13 26.3 15.5 26.3 18 27.5C20.5 28.7 23 28.7 25.5 27.5"
        stroke="hsl(var(--earth-warm))"
        strokeOpacity="0.75"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Silhueta minimalista de coqueiro único (traço fino e folhas limpas)
 */
export function CoconutPalmTree({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 302C60 296 92 296 122 302C152 308 184 308 216 302"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M115 300C112 232 121 164 143 96C145 92 148 93 147 97C129 165 122 232 126 300H115Z"
        fill="currentColor"
        fillOpacity="0.78"
      />
      <circle cx="140" cy="100" r="3.8" fill="currentColor" fillOpacity="0.85" />
      <circle cx="147" cy="102" r="3.8" fill="currentColor" fillOpacity="0.85" />
      <path
        d="M142 94C114 89 84 102 64 130C86 113 112 105 138 101"
        fill="currentColor"
        fillOpacity="0.82"
      />
      <path
        d="M142 92C110 70 76 70 50 88C80 81 110 83 138 96"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M144 92C127 58 104 40 78 38C104 51 123 70 138 92"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <path
        d="M146 92C159 56 180 38 204 36C180 51 163 70 148 92"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <path
        d="M146 93C176 74 206 76 226 96C200 87 174 89 148 98"
        fill="currentColor"
        fillOpacity="0.76"
      />
      <path
        d="M146 96C172 96 198 112 212 140C192 120 170 109 146 103"
        fill="currentColor"
        fillOpacity="0.82"
      />
    </svg>
  );
}

/**
 * Silhueta minimalista de dois coqueiros inclinados com linha de horizonte e onda
 */
export function TwinPalmsCoastal({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="236"
        cy="128"
        r="32"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <path
        d="M120 220C122 168 135 118 158 68C160 65 163 66 162 70C143 118 133 168 131 220H120Z"
        fill="currentColor"
        fillOpacity="0.76"
      />
      <circle cx="156" cy="73" r="3.4" fill="currentColor" fillOpacity="0.85" />
      <circle cx="163" cy="75" r="3.4" fill="currentColor" fillOpacity="0.85" />
      <path
        d="M159 69C132 63 104 72 84 98C106 83 131 76 156 75"
        fill="currentColor"
        fillOpacity="0.82"
      />
      <path
        d="M159 68C130 48 98 48 74 65C102 58 130 60 156 71"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M161 68C148 40 128 24 106 22C128 34 145 49 157 68"
        fill="currentColor"
        fillOpacity="0.65"
      />
      <path
        d="M163 68C177 40 198 26 218 26C196 38 179 51 165 69"
        fill="currentColor"
        fillOpacity="0.68"
      />
      <path
        d="M163 69C190 53 218 57 238 77C214 68 189 68 164 74"
        fill="currentColor"
        fillOpacity="0.78"
      />
      <path
        d="M162 72C185 76 207 90 218 115C201 96 182 85 161 78"
        fill="currentColor"
        fillOpacity="0.82"
      />

      <path
        d="M175 220C184 182 200 148 222 116C224 113 226 115 225 118C207 150 194 184 185 220H175Z"
        fill="currentColor"
        fillOpacity="0.68"
      />
      <circle cx="221" cy="120" r="2.8" fill="currentColor" fillOpacity="0.78" />
      <path
        d="M222 116C201 109 180 114 166 132C183 121 200 118 220 120"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M223 115C209 95 190 88 171 91C190 97 207 105 221 116"
        fill="currentColor"
        fillOpacity="0.66"
      />
      <path
        d="M225 115C241 97 262 93 280 100C261 102 243 108 226 117"
        fill="currentColor"
        fillOpacity="0.74"
      />
      <path
        d="M225 117C245 116 266 125 277 144C260 131 243 124 225 121"
        fill="currentColor"
        fillOpacity="0.76"
      />

      <path
        d="M40 220C84 213 128 213 174 220C220 227 264 227 308 220"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M72 232C112 226 152 226 192 232C232 238 268 238 296 232"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoastalDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`max-w-[1320px] mx-auto px-5 sm:px-8 flex items-center gap-5 ${className}`}
    >
      <div className="h-px flex-1 bg-hairline" />
      <svg
        viewBox="0 0 88 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-16 h-7 text-earth/80 shrink-0"
      >
        <path
          d="M8 23C20 17 32 17 44 23C56 29 68 29 80 23"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M43 22C43 17 44 13 45 10"
          stroke="hsl(var(--accent-primary))"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M45 10C41 7.5 36.5 8 34 10.5C37.5 10.6 41.2 10.8 45 10Z"
          fill="hsl(var(--accent-primary))"
        />
        <path
          d="M45 10C49 7.5 53.5 8 56 10.5C52.5 10.6 48.8 10.8 45 10Z"
          fill="hsl(var(--accent-primary))"
        />
        <path
          d="M45 10C42.5 6 39 4.5 36 5.2C39.5 6.5 42.5 8.2 45 10Z"
          fill="hsl(var(--accent-primary))"
          fillOpacity="0.72"
        />
        <path
          d="M45 10C47.5 6 51 4.5 54 5.2C50.5 6.5 47.5 8.2 45 10Z"
          fill="hsl(var(--accent-primary))"
          fillOpacity="0.72"
        />
      </svg>
      <div className="h-px flex-1 bg-hairline" />
    </div>
  );
}
