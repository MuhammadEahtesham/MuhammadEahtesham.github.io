/** Line drawings on top of the cards, on a 240 x 120 canvas. Shapes with class "a" are
    olive and draw themselves on hover (pathLength lets one animation fit them all). */
export const drawings = {
  tower: `
    <path d="M52 98L66 44L80 98M57 80H75M61 63H71"/>
    <circle cx="66" cy="38" r="4"/>
    <path d="M54 50a17 17 0 0 1 0-24M78 50a17 17 0 0 0 0-24M45 58a29 29 0 0 1 0-40M87 58a29 29 0 0 0 0-40"/>
    <path d="M112 98H212M112 84H134L140 78L146 84H158"/>
    <path class="a" pathLength="1" d="M158 84L168 30L176 70L184 24L194 84H212"/>
  `,
  honeynet: `
    <path d="M78 92a22 22 0 0 1-2-44a32 32 0 0 1 60-12a26 26 0 0 1 28 56Z"/>
    <path class="a" pathLength="1" d="M120 48L134 56V72L120 80L106 72V56Z"/>
    <circle class="a" pathLength="1" cx="120" cy="64" r="4"/>
    <path d="M24 40H50M44 34L50 40L44 46M20 74H46M40 68L46 74L40 80M216 58H190M196 52L190 58L196 64"/>
  `,
  shield: `
    <rect x="48" y="20" width="124" height="80" rx="6"/>
    <path d="M48 38H172M64 54H112M64 68H104M64 82H112"/>
    <circle cx="58" cy="29" r="2"/>
    <circle cx="67" cy="29" r="2"/>
    <circle cx="76" cy="29" r="2"/>
    <path class="a filled" pathLength="1" d="M164 48l24 8v18q0 20-24 32q-24-12-24-32v-18z"/>
    <path class="a" pathLength="1" d="M153 76l8 8l15-17"/>
  `,
  logs: `
    <rect x="28" y="16" width="46" height="24" rx="4"/>
    <rect x="28" y="48" width="46" height="24" rx="4"/>
    <rect x="28" y="80" width="46" height="24" rx="4"/>
    <path d="M36 28H64M36 60H58M36 92H66"/>
    <path d="M74 28c30 0 30 32 58 32M74 60h58M74 92c30 0 30-32 58-32"/>
    <circle class="a" pathLength="1" cx="160" cy="56" r="26"/>
    <path class="a" pathLength="1" d="M179 75L200 96M148 56H172"/>
  `,
  defacement: `
    <rect x="44" y="20" width="116" height="80" rx="6"/>
    <path d="M44 38H160M60 54H104M60 68H92M60 82H104"/>
    <circle cx="54" cy="29" r="2"/>
    <circle cx="63" cy="29" r="2"/>
    <circle cx="72" cy="29" r="2"/>
    <path class="a" pathLength="1" d="M124 68H204M192 56L204 68L192 80"/>
  `,
  ransomware: `
    <rect x="34" y="44" width="66" height="32" rx="6"/>
    <path d="M100 50H122V70H100M108 57H114M108 63H114M46 60H70"/>
    <path d="M132 60H146" stroke-dasharray="2 6"/>
    <rect class="a" pathLength="1" x="156" y="54" width="48" height="40" rx="5"/>
    <path class="a" pathLength="1" d="M166 54V42a14 14 0 0 1 28 0V54M180 70V79"/>
  `,
  calendars: `
    <rect x="32" y="28" width="88" height="56" rx="5"/>
    <path d="M76 84V98M58 98H94"/>
    <rect x="142" y="22" width="40" height="36" rx="4"/>
    <path d="M142 33H182M152 18V26M172 18V26"/>
    <rect class="a" pathLength="1" x="168" y="66" width="40" height="36" rx="4"/>
    <path class="a" pathLength="1" d="M168 77H208M178 62V70M198 62V70"/>
    <path d="M76 44V60M76 68V68.5"/>
  `,
  database: `
    <rect x="28" y="46" width="92" height="28" rx="14"/>
    <path class="a" pathLength="1" d="M46 55V62M53 55V62"/>
    <path d="M64 60H100M128 60H146M140 54L146 60L140 66"/>
    <ellipse cx="184" cy="32" rx="26" ry="9"/>
    <path d="M158 32V88a26 9 0 0 0 52 0V32M158 51a26 9 0 0 0 52 0M158 70a26 9 0 0 0 52 0"/>
  `,
  ticket: `
    <path d="M36 36H128V52a8 8 0 0 0 0 16V84H36V68a8 8 0 0 0 0-16Z"/>
    <path d="M58 52H104M58 66H90"/>
    <circle class="a" pathLength="1" cx="162" cy="60" r="14"/>
    <path class="a" pathLength="1" d="M176 60H214M202 60V71M213 60V69"/>
  `,
  macro: `
    <path d="M66 14H120L140 34V106H66ZM120 14V34H140"/>
    <path d="M78 46H86M92 46H112M78 60H98M104 60H110M78 74H84M90 74H104M78 88H108"/>
    <circle class="a" pathLength="1" cx="146" cy="66" r="22"/>
    <path class="a" pathLength="1" d="M162 82L182 102M136 66H156"/>
  `,
};
export type Graphic = keyof typeof drawings;
export const graphics = Object.keys(drawings) as [Graphic, ...Graphic[]];

/** Small drawings on the certificate and award cards, on a 44 x 44 canvas. */
export const badges = {
  shield: `
    <path d="M22 4L37 9V21Q37 34 22 40Q7 34 7 21V9Z"/>
    <path class="a" pathLength="1" d="M14 22L20 28L31 16"/>
  `,
  lock: `
    <rect x="9" y="19" width="26" height="20" rx="3"/>
    <path d="M14 19V13a8 8 0 0 1 16 0V19"/>
    <path class="a" pathLength="1" d="M16 29L20 33L28 25"/>
  `,
  network: `
    <circle cx="22" cy="9" r="4"/>
    <circle cx="9" cy="34" r="4"/>
    <circle cx="35" cy="34" r="4"/>
    <path class="a" pathLength="1" d="M20 13L11 30M13 34H31M33 30L24 13"/>
  `,
  board: `
    <rect x="5" y="7" width="34" height="30" rx="3"/>
    <path d="M16 7V37M28 7V37M9 14H12M9 20H12M20 14H24"/>
    <path class="a" pathLength="1" d="M31 15L33 17L36 13"/>
  `,
  star: `
    <path class="a" pathLength="1" d="M22 5L27 16L39 17L30 25L33 37L22 31L11 37L14 25L5 17L17 16Z"/>
  `,
  trophy: `
    <path d="M13 6H31V18Q31 27 22 27Q13 27 13 18ZM13 10H6Q6 19 14 20M31 10H38Q38 19 30 20M22 27V35M14 38H30"/>
    <path class="a" pathLength="1" d="M19 11H25L22 15Q26 16 24 20Q21 22 19 19"/>
  `,
  flag: `
    <path d="M10 40V5"/>
    <path class="a" pathLength="1" d="M10 7Q18 3 24 7Q30 11 37 7V24Q30 28 24 24Q18 20 10 24"/>
  `,
};
export type Badge = keyof typeof badges;
