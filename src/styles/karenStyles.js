// Karen look: the art files, and the ruler as thick bamboo that can be read on the meadow.
const ART = "/karen-intro-svgs";

export const KAREN_ART = {
  scene: `${ART}/scene-intro.svg`,
  bambooLeft: `${ART}/bamboo-left.svg`,
  bambooRight: `${ART}/bamboo-right.svg`,
  titleBanner: `${ART}/title-banner.svg`,
  titleBannerPhone: `${ART}/title-banner-phone.svg`, // phones held upright: the same sign on long ropes
  bottomStrip: `${ART}/bottom-background.svg`,
  drum: `${ART}/drum-horns-empty.svg`, // the drum without its ▶: our Play/Pause icon goes on top
  boyStanding: `${ART}/boy-standing.svg`,
  boyWalking: `${ART}/boy-side-walking.svg`, // the art faces right
};

// The scene picture as the Introduction backdrop: its size (1280 x 530), and where the ground
// line goes: 96 picture px above its bottom edge, on the meadow in front of the village (like a
// 1366 x 768 laptop). The ruler and the boy stand there on every screen.
export const KAREN_BACKDROP = { width: 1280, height: 530, groundUp: 96 };
// How the Introduction scene fits (read by SimulationScene):
// --side = room kept free at the left and right of the ruler: phones 8px (no bamboo, so the ruler
// can be long); sm and up 72px (the bamboo); phones turned sideways 40px (the bamboo is thin there).
// --man-scale = how much bigger the boy is: phones turned sideways 2.85 (it stays clear of the sign
// and the time box). Phones held upright get their sizes from SimulationScene.
// --ground-at-bottom = 1: the ruler sits near the scene's bottom, not on the picture's meadow spot
// (phones turned sideways: the scene is short, so this gives the boy room).
// --numbers-like-charts = 1: the ruler numbers are as big as on the Charts tab (tablets: the bamboo
// at the sides makes the ruler shorter, but not the numbers).
// --man-pins-scale = 0.75: the boy at 3/4 size on 1024px tablets turned sideways (the Charts tab does
// this with a shorter scene, see App.jsx).
// --upright-side = the room at the sides when this phone is held upright (8px, see --side). Set only on
// phones turned sideways: the boy is then never taller than with the phone held upright.
export const KAREN_SCENE_FIT = "[--side:8px] sm:[--side:72px] sideways:[--side:40px] sideways:[--man-scale:2.85] sideways:[--ground-at-bottom:1] sideways:[--upright-side:8px] tablet:[--numbers-like-charts:1] tablet-1024:[--man-pins-scale:0.75]";

// The scene's own colours (from scene-intro.svg): sky to meadow. Shown behind the
// Introduction scene until its picture arrives, so a slow connection shows no empty box.
export const KAREN_SCENE_PLACEHOLDER =
  "bg-[linear-gradient(to_bottom,#5E9ED6_0%,#D6E9EF_55%,#6E9E48_62%,#46703A_100%)]";

// The Charts tab's top strip (the short scene with the boy): cream in Record, light blue in
// Playback, so blue only ever means Playback.
export const KAREN_CHARTS_STRIP = { record: "bg-[#F3EBDD]", playback: "bg-blue-50" };

// The two view tabs (Stitch look): the open tab is red, the other is light yellow.
// They hang from the scene's top-left corner, so their bottom corners are round.
export const KAREN_TAB = {
  // The tabs and the Install button, side by side, floating on the scene's top-left corner (uses no height)
  row: "absolute top-0 left-0 z-20 flex items-center gap-3",
  base: "h-[32px] px-4 flex items-center text-sm font-bold border border-t-0 rounded-b-lg",
  open: "bg-[#B4262D] border-[#8A1C22] text-white cursor-default select-none",
  closed: "bg-[#FBE28E] border-[#D8B966] text-[#6E1C17] cursor-pointer transition-colors hover:bg-[#F7D877] focus-visible:outline-2 focus-visible:outline-[#B4262D]",
};

// The Install button beside the tabs (Stitch look): a small beige box with a thin brown edge: icon + word
export const KAREN_INSTALL = {
  button: "h-7 pl-2 pr-3 max-[360px]:pr-2 rounded-md flex items-center gap-1 text-sm font-bold cursor-pointer border border-[#78350F]/30 bg-[#EBD9BC] text-[#292524] transition-colors hover:bg-[#CFB794] active:bg-[#BFA47E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4262D]",
  // The word "Install": hidden on phones narrower than 360px, so the tabs and the time box fit
  word: "max-[360px]:hidden",
  hint: "absolute right-0 top-full mt-2 z-30 w-56 rounded-md border border-[#78350F]/30 bg-[#EBD9BC] px-3 py-2 text-sm text-[#3B2A14] shadow-lg",
};

// The hanging title sign: its ropes start at the top edge of the scene, centered (Introduction only).
// Short laptop screens: 200px. Tablets and phones turned sideways: 150px, so it stays clear of the Install button.
// Phones held upright: 200px wide on long ropes (title-banner-phone.svg), hanging in the sky under the tabs.
export const KAREN_BANNER = "absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[88px] lg:[@media(max-height:600px)]:w-[200px] lg:[@media(max-height:600px)]:h-[59px] max-lg:w-[150px] max-lg:h-[44px] max-sm:w-[200px] max-sm:h-[115px] pointer-events-none";

// The page behind everything under the scene: light cream, with the rice-field strip along the bottom
export const KAREN_PAGE = {
  bg: "bg-[#F5F9F3]",
  stickyBg: "max-lg:bg-[#F5F9F3]",
  strip: "absolute inset-x-0 bottom-0 -z-10 h-[112px] w-full max-w-none pointer-events-none max-lg:hidden", // laptops only
  // Around the bottom bar. Phones and tablets: none, so the bar is full width on the screen's bottom edge.
  // Laptops: room at the sides, and a gap under it (more on tall screens with a mouse; touch tablets
  // turned sideways keep the small gap, so the charts get the room).
  barWrap: "lg:px-4 lg:pb-2 lg:[@media(min-height:700px)_and_(pointer:fine)]:pb-8",
};

// Dark wood (Stitch look): light brown at the top to dark brown at the bottom, gold edge, light-gold text
const WOOD = "border-2 border-[#D97706]/40 bg-[linear-gradient(180deg,#6C4122_0%,#4B2B13_50%,#341C0C_100%)] text-(--bar-icon) shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_3px_6px_rgba(0,0,0,0.35)]";
// Mouse on it: brighter and a little bigger. Pressed: a little smaller. "Reduce motion": no animation.
const PRESSABLE = "transition motion-reduce:transition-none enabled:hover:brightness-125 enabled:hover:scale-108 enabled:active:scale-95";

// The bottom bar (Stitch look): woven rattan (.karen-rattan in index.css) behind dark wood buttons with
// gold text; Reset All is solid red.
// Phones and tablets: full width with a dark line on top, 2 rows (round buttons + drum, then the rest).
// Phone turned sideways (short screen): one row, so the sliders still fit above it.
// Laptops: a rounded pill with a dark edge, one row.
export const KAREN_BAR = {
  // The bar's colors, by mode. The icons and words (--bar-icon) and the red parts (--bar-accent: the chosen
  // mode, the drum's centre; --bar-accent-dark: the drum's edge) read these, so Record is gold and red,
  // and Playback is light blue and blue. Reset All stays red in both: it is a warning button.
  recordColors: "[--bar-icon:#FDE68A] [--bar-accent:#B4262D] [--bar-accent-dark:#7E1A1F]",
  playbackColors: "[--bar-icon:#BFDBFE] [--bar-accent:#2563EB] [--bar-accent-dark:#1E3A8A]",
  box: "karen-rattan relative isolate w-full flex flex-wrap items-center gap-y-2 max-lg:justify-center max-lg:border-t-2 max-lg:border-[#5C3716] max-lg:py-3.5 max-lg:gap-y-2.5 max-sm:px-2 max-sm:gap-x-[5px] sm:max-lg:px-6 sm:max-lg:gap-x-3 sideways:gap-x-2 lg:max-w-[1000px] xl:max-w-[1150px] lg:justify-between lg:py-[18px] lg:[@media(max-height:600px)]:py-[10px] lg:rounded-full lg:border-2 lg:border-[#5C3716]",
  // Laptops: side padding and gaps. The Charts tab uses `compact` instead, so all the buttons fit
  // in one row from 1024px wide.
  roomy: "lg:px-9 lg:gap-x-6",
  compact: "lg:px-4 lg:gap-x-3",
  // Formula, Clear Data and Reset All: icon + word. Phones show only the icon (see iconOnly), so
  // they need no phone padding here (it would squeeze the icon)
  word: "my-1 sideways:my-0 h-10 px-3 sm:px-4 rounded-full flex items-center gap-2 text-sm font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed max-sm:my-0 max-sm:h-9",
  // Phone turned sideways: Formula, Clear Data and Reset All show only their icon, so one row fits
  iconSideways: "sideways:w-9 sideways:h-9 sideways:px-0 sideways:justify-center",
  // Phones (upright or sideways): every round button's icon is 20px, so they match and are easy to see
  icon: "max-sm:size-5 sideways:size-5",
  // Phones: Formula, Clear Data and Reset All show only their icon in a 36px circle, like the other
  // round buttons (the words stay for screen readers)
  iconOnly: "max-sm:w-9 max-sm:px-0 max-sm:justify-center",
  clear: `${WOOD} ${PRESSABLE}`, // Clear Data and Formula
  reset: `border-2 border-[#F59E0B]/50 bg-[#B4262D] text-[#FEF3C7] shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_3px_6px_rgba(0,0,0,0.35)] ${PRESSABLE}`,
  round: `w-9 h-9 sm:w-10 sm:h-10 sideways:w-9 sideways:h-9 rounded-full flex items-center justify-center cursor-pointer ${WOOD} ${PRESSABLE} disabled:opacity-40 disabled:cursor-not-allowed`,
  modeBox: `flex gap-1 p-1 rounded-full ${WOOD} max-lg:order-2 sideways:order-1 max-sm:p-0.5 sideways:p-0.5`,
  // One part of the mode switch (phones: smaller)
  modeOption: "relative px-4 h-8 flex items-center gap-2 rounded-full text-sm font-bold transition-colors max-sm:h-[26px] max-sm:px-2.5 max-sm:text-xs max-sm:gap-1.5 sideways:h-[26px] sideways:px-2.5 sideways:text-xs sideways:gap-1.5",
  modeOn: "bg-(--bar-accent) text-[#FEF3C7]",
  modeOff: "text-(--bar-icon)",
  // The drum: 80% of the art's size (86 x 66px) on every screen
  drum: "relative w-[86px] h-[66px] -my-[14px] shrink-0 cursor-pointer transition hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--bar-accent)",
  // The drum's centre (red in Record, blue in Playback) drawn on top at its full 32px, so only the gold ring and the horns get smaller
  drumRed: "absolute left-1/2 top-[32px] size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-(--bar-accent-dark) bg-(--bar-accent)",
  // The Play / Pause icon on the red centre
  drumIcon: "absolute left-1/2 top-[32px] -translate-x-1/2 -translate-y-1/2 text-white",
};

// The mode colors: red = Record, blue = Playback. The bottom bar (KAREN_BAR) and the time box (KAREN_TIME_EDGE)
// use the same blues and reds (Tailwind needs them written out in full there), and the charts' "now" band uses these.
export const MODE_COLORS = { record: "#B4262D", playback: "#2563EB" };

// The scene's edge glow (index.css: .karen-flash, .karen-pulse), in the MODE_COLORS as "r g b".
// pointer-events-none: taps go through it to the boy and the scene.
export const KAREN_GLOW = {
  flash: "karen-flash absolute inset-0 rounded-[inherit] pointer-events-none",
  pulse: "karen-pulse absolute inset-0 rounded-[inherit] pointer-events-none",
  record: "[--glow:180_38_45]", // #B4262D
  playback: "[--glow:37_99_235]", // #2563EB
};

// The row across the top of the scene: the mode badge and the time box. The time box is at the right
// end on every screen (the tabs are at the top-left). Taps go through it to the scene and the tabs.
export const KAREN_TOP_ROW = "absolute top-2 inset-x-2 z-10 flex items-center justify-end gap-3 max-sm:gap-1.5 pointer-events-none";
// The time box (Stitch look): a beige box with an edge (brown in Record, blue in Playback), dark text.
// Phones (upright or sideways): smaller (28px tall, 16px numbers), so the boy has more room.
export const KAREN_TIME_EDGE = { record: "[--time-edge:#82542A]", playback: "[--time-edge:#2563EB]" };
export const KAREN_TIME = "h-9 min-w-[96px] px-3 flex items-center justify-center rounded-md border-2 border-(--time-edge) bg-[#EBD9BC] shadow-sm font-mono text-xl font-bold text-[#1C1917] max-sm:h-7 max-sm:min-w-[72px] max-sm:px-2 max-sm:text-base sideways:h-7 sideways:min-w-[72px] sideways:px-2 sideways:text-base";
// The ⏱ button left of the time box: the same height, edge and beige (phones: smaller, like the time box).
// pointer-events-auto: the top row lets taps through, but this button must get them.
export const KAREN_TIME_BUTTON = "pointer-events-auto h-9 w-9 flex items-center justify-center rounded-md border-2 border-(--time-edge) bg-[#EBD9BC] shadow-sm text-[#1C1917] cursor-pointer transition hover:brightness-105 active:scale-95 max-sm:h-7 max-sm:w-7 sideways:h-7 sideways:w-7";
// The ⏱ panel: a white card just under the time box (the Formula panel's look), over the scene and the charts
export const KAREN_TIME_PANEL = "absolute right-2 top-12 max-sm:top-10 sideways:top-10 z-30 w-[min(260px,calc(100vw-16px))] rounded-2xl border-t-4 border-blue-600 bg-white shadow-xl p-3 flex flex-col gap-2";
// A → B in the ⏱ panel: a small light button (greyed when there are not 2 pins)
// The ⏱ panel's − and + buttons, beside each time box. touch-none + select-none: holding a
// finger on it repeats the step (no page scroll, no text pick). At the edge: grey (aria-disabled).
export const KAREN_STEP_BUTTON = "h-8 w-8 shrink-0 rounded border border-slate-300 bg-slate-50 text-lg font-bold leading-none text-slate-700 cursor-pointer select-none touch-none transition-colors hover:bg-slate-100 active:bg-slate-200 aria-disabled:opacity-40 aria-disabled:cursor-not-allowed disabled:opacity-40 disabled:cursor-not-allowed";
export const KAREN_PIN_RANGE_BUTTON ="self-start h-8 px-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-bold text-slate-700 cursor-pointer transition-colors enabled:hover:bg-slate-100 enabled:active:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed";

// The number box (Stitch look), on every screen and both tabs: beige, thin brown edge,
// number + unit inside. The digits stay 16px, so iPhones don't zoom in.
export const KAREN_NUMBER = {
  // Phones: a fixed 87px box with very little padding and space, so the bar gets more room
  box: "flex items-center gap-px sm:gap-1 whitespace-nowrap h-7 sm:h-8 px-0.5 sm:px-2 w-[87px] sm:w-auto rounded-md border",
  // Record: the beige box you type in
  editable: "border-[#78350F]/40 bg-[#EBE1CE] shadow-inner focus-within:ring-2 focus-within:ring-[#78350F]/40",
  // Playback (read-only): no box, just the number + unit, in the same place
  plain: "border-transparent",
  // Phones: the number gets the room the unit leaves ("-123.45" fits next to m and m/s; next to
  // m/s² up to "-99.99"), with slim digits that still keep the same width (no wiggle).
  // Tablets and laptops: room for 7 characters, typewriter digits.
  number: "flex-1 min-w-0 sm:flex-none sm:w-[62px] bg-transparent text-right font-sans tabular-nums sm:font-mono text-base font-bold text-[#1C1917] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
  unit: "text-xs sm:text-sm font-bold",
};

// The Intro tab's 3 sliders. Phones (Stitch look): one line each, and the 3 lines share
// columns so the bars line up: name (x) | bar | number box.
// Tablets and laptops: name + box, the bar under them, -10 / 10 under its ends.
// -10 and 10: not on phones (longer bar), and not on phones turned sideways (no room). On a narrow
// tall tablet (640 to 833px) the tick box sits between them (see arrowInRow3), so they stay at the top.
const INPUT_END = "hidden sm:block sideways:hidden sm:text-sm sm:leading-none sm:text-gray-600 sm:row-start-3 sm:max-[833px]:self-start";
export const KAREN_INPUT = {
  // Phones: one grid with 3 columns. sm and up: side by side, as before.
  // Phone turned sideways: no bamboo there (see App.jsx), so no side space at all: the inputs get the whole width
  area: "shrink-0 grid grid-cols-[max-content_1fr_max-content] items-center gap-x-1.5 gap-y-2.5 px-3 py-3 sm:flex sm:flex-row sm:gap-2 sm:px-[60px] lg:px-[72px] sideways:px-0 sm:py-2 sm:max-[833px]:items-start",
  // One value. Phones: one line using the area's columns. sm and up: 2 columns, 3 lines. 640 to 1023px:
  // only 4px at the sides (the bamboo already has its 72px in the area), so the 3 inputs get all the room they can.
  row: "col-span-3 grid grid-cols-subgrid items-center sm:flex-1 sm:min-w-0 sm:grid-cols-[1fr_auto] sm:gap-2 sm:max-[700px]:gap-x-1 sm:px-1 sm:py-3 lg:px-3 sideways:py-1",
  name: "flex items-center gap-1 whitespace-nowrap text-xs font-bold sm:text-base sm:max-[700px]:text-sm sm:col-start-1 sm:row-start-1",
  symbol: "text-xs text-stone-700 sm:hidden", // (x) (v) (a): phones only
  min: `${INPUT_END} sm:col-start-1`,
  max: `${INPUT_END} sm:col-start-2 sm:justify-self-end`,
  slider: "sm:col-span-2 sm:row-start-2",
  box: "sm:col-start-2 sm:row-start-1 sm:justify-self-end", // only where the box sits; its look is KAREN_NUMBER
  // Charts tab, phones only: one line above each chart. Each line is its own grid; a fixed
  // name column (it can still grow) and the fixed-width box make the 3 lines line up.
  chartLine: "w-full grid grid-cols-[minmax(6rem,max-content)_1fr_max-content] items-center gap-x-1.5 sm:hidden",
  // The "show arrow" tick box (Velocity and Acceleration only): the box, then the vector symbol
  // (v or a with a small arrow over it) in the value's color. The symbol is 24px high and sets the
  // row's height, so it is easy to tap.
  arrowToggle: "flex items-center gap-0.5 cursor-pointer",
  // On the Intro tab the tick box is drawn twice and CSS shows one. Next to the name (phones, and
  // laptops and wide tablets). Or, on a tall tablet 640 to 833px wide, where each column is too narrow
  // to hold the name, the tick box and the number box in one line: in the third line, between -10 and 10.
  arrowInName: "flex sm:max-[833px]:hidden",
  arrowInRow3: "hidden sm:max-[833px]:block sm:max-[833px]:col-start-1 sm:max-[833px]:col-span-2 sm:max-[833px]:row-start-3 sm:max-[833px]:justify-self-center",
  arrowCheck: "w-4 h-4 cursor-pointer",
  arrowIcon: "w-[30px] h-6",
  // The slider knob in Playback: grey, because the slider can't move there
  lockedKnob: "#A8A29E",
};

export const KAREN_RULER = {
  ground: "#B9C74A", // bamboo body (used when there is no gradient)
  gradient: ["#F2F5C6", "#D9E27A", "#B9C74A", "#9DAE35", "#76881F"], // top to bottom, like round bamboo
  edge: "#4E5E18", // thin dark edge around the bar
  groundWidth: 20, // as long as the ruler (-10 to 10), not the whole scene
  groundHeight: 0.24, // thick, like real bamboo
  tick: "#3A4710", // the joints
  tickWidth: 0.05, // thicker than the plain look
  tickDrop: 0, // joints sit on the bar, not below it
  tickHeight: 0.24, // joints go through the whole bar
  tickLabeledHeight: 0.24,
  labelDrop: 0.2, // numbers right under the bar
  edgeMark: "#CFEAFF", // the end marks when the ruler grows past 10 m: light blue, easy to see on grass
  zero: "#FFE680", // the "0 meters" label
  zeroTick: "#C62828", // the 0 stick: red, so it stands out on the bar
  label: "#FFFFFF",
  outline: "#1F3A0C", // dark edge, so the numbers stand out on any grass
};
// The same ruler on phones and tablets (SimulationScene's phone look): 2 times thicker, numbers lower
export const KAREN_RULER_PHONE = { ...KAREN_RULER, groundHeight: 0.48, tickHeight: 0.48, tickLabeledHeight: 0.48, labelDrop: 0.32 };
