/*
 * Case study: the healthcare mobile app. Under NDA: never name the company, its products or
 * its patient portal, here or in the prototype. The scribe is "the ambient AI scribe".
 * Screens come from the de-branded prototype in public/prototypes/healthcare-app; its patients
 * and clinics are made up.
 */
import type { CaseData } from "./caseData";
import home from "../../assets/healthcare/home.webp";
import appointmentSheet from "../../assets/healthcare/appointment-sheet.webp";
import scribeOptions from "../../assets/healthcare/scribe-options.webp";
import scribeRecording from "../../assets/healthcare/scribe-recording.webp";
import scribeSummary from "../../assets/healthcare/scribe-summary.webp";
import scribeOrders from "../../assets/healthcare/scribe-orders.webp";
import schedule from "../../assets/healthcare/schedule.webp";
import labs from "../../assets/healthcare/labs.webp";
import charge from "../../assets/healthcare/charge.webp";
import reviewpn from "../../assets/healthcare/reviewpn.webp";
import patientHub from "../../assets/healthcare/patient-hub.webp";
import patientHubDark from "../../assets/healthcare/patient-hub-dark.webp";
import patientLabs from "../../assets/healthcare/patient-labs.webp";

export const healthcareCase: CaseData = {
  id: "mobile",
  index: "04/08",
  title: "HEALTHCARE MOBILE APP",
  oneLiner: "Rebuilding a 2008 clinical app around how care actually moves. Rollout went from 8% to 65% of customers in five months.",
  meta: {
    role: "Senior Designer, led 2 designers",
    scope: "iOS and Android redesign, plus its ambient AI scribe",
    team: "Design, Product, Engineering, BA",
    focus: "Workflow UX, platform patterns, design system",
  },
  heroScreens: [
    { src: home, alt: "Home screen with tiles for schedule, encounters, labs, refills, charges, messages, notes and documents" },
    { src: appointmentSheet, alt: "An appointment opened in a bottom sheet, with buttons to scribe, dictate, take a photo, start a televisit or call" },
    { src: scribeRecording, alt: "The ambient AI scribe recording a visit, with a live transcript and the speakers it has recognised" },
  ],
  context: [
    "Providers and nurse practitioners use this app between rooms and on site visits, often with one hand free. More and more of their work had moved to the phone. The app, designed in 2008, hadn't moved with them, and customers were complaining.",
    "This work is under NDA. The company isn't named, product names are changed, and every patient and clinic in the screens is made up.",
  ],
  challenge: {
    body: "The complaints pointed at screens, but the cause sat underneath them. Years of feature-led changes had left the app with no shared interaction patterns. Tapping an input could open a dropdown, a dropdown below the fold, or a sheet. Filters changed from screen to screen. iOS and Android shared one design that followed the rules of neither. Core flows broke halfway through, and the AI scribe was hardest to use in the moment it mattered: during the visit.",
    glance: [
      ["WHO", "Providers and nurse practitioners, mid-visit; average user around 55"],
      ["GOAL", "Make mobile dependable enough for real clinical work, not a side door to the desktop"],
      ["BLOCKER", "Broken core flows, inconsistent inputs, too many taps"],
      ["ROOT CAUSE", "Feature-first design, with no system governing how anything behaved"],
    ],
    bet: "If every module used the same list, the same sheet and the same actions, a clinician who learned one would know them all, and would trust the app enough to work from it.",
  },
  journey: [
    {
      label: "01 — FIND WHAT HURTS MOST",
      intro: "With ten modules to redesign, the first job was deciding where the damage was. We worked from four sources: the complaints customers had already filed, conversations with providers and nurse practitioners about how they use the app on the job, usage data on which flows people relied on and where they dropped off, and usability tests of the prototype before rollout.",
    },
    {
      label: "02 — THREE BEHAVIORS BECAME ONE",
      options: [
        { version: "LEGACY · 3 INPUT BEHAVIORS", tag: { text: "REPLACED", kind: "explored" }, body: "Standard dropdowns, dropdowns below the fold that forced scrolling, and bottom sheets, depending on the screen. Filters varied too, and text went as small as 12px." },
        { version: "ONE PATTERN · BOTTOM SHEETS", tag: { text: "SHIPPED", kind: "shipped" }, highlight: true, body: "Tap an appointment and its details rise over the schedule, next actions first. Close it and you're exactly where you were. Every picker and filter follows the same rule, on a raised minimum type size, governed by one new design system for web and mobile." },
      ],
      screens: [
        { src: appointmentSheet, alt: "An appointment sheet over the schedule", caption: "Actions first, details below" },
        { src: scribeOptions, alt: "A smaller sheet offering to start a recording or view two earlier summaries", caption: "A sheet on a sheet, for one quick choice" },
      ],
      call: "I chose one pattern everywhere over the best pattern for each case. A dropdown is sometimes quicker for two options, but a clinician mid-visit needs predictability more than they need the saved tap.",
    },
    {
      label: "03 — TWO PLATFORMS, TWO SETS OF RULES",
      options: [
        { version: "ONE DESIGN FOR BOTH", tag: { text: "REPLACED", kind: "explored" }, body: "The old app looked the same on every phone, so it felt native on none." },
        { version: "SHARED FLOWS, NATIVE CONTROLS", tag: { text: "SHIPPED", kind: "shipped" }, highlight: true, body: "Flows and content are shared. Navigation, controls and gestures belong to each platform: Apple's Human Interface Guidelines on iOS, Material Design on Android. On iOS that means large titles, sheets, segmented controls, swipe actions, and a tab bar for the four places people go most." },
      ],
      call: "Consistency had to live in the behavior, not in the pixels. Two control sets are more to maintain than one, but people arrive already knowing how their own phone works, and that's training we don't have to give them.",
    },
    {
      label: "04 — ONE CARD LANGUAGE, MANY JOBS",
      intro: "Schedule, labs, charges and notes ask for different decisions, so each got a card built for its own. The grammar never changes: the name leads, status sits in a colored tag, and the line that matters most is the first one you read.",
      screens: [
        { src: schedule, alt: "Schedule cards showing time, visit type, status and clinic", caption: "Schedule: who's next, and are they here" },
        { src: labs, alt: "Lab and imaging cards tagged Abnormal, Positive or Normal", caption: "Labs: abnormal results stand out" },
        { src: charge, alt: "A rounding list grouped by facility with incomplete charges flagged", caption: "Rounding: what still needs a code" },
        { src: reviewpn, alt: "Progress notes grouped by patient, tagged Unsigned, Incomplete or Co-sign", caption: "Notes: the oldest open note first" },
      ],
    },
    {
      label: "05 — THE PATIENT, ON ONE SCREEN",
      intro: "The patient hub is ordered by clinical risk, not by database section. Identity and contact come first, then allergies in red before anything else. Appointments, abnormal labs and the timeline follow, with every module a tap away.",
      screens: [
        { src: patientHub, alt: "Patient hub with call, video, email and contact buttons, allergies and appointments", caption: "Allergies before anything else" },
        { src: patientLabs, alt: "A patient's labs, imaging and procedures grouped by month", caption: "Results, by month" },
        { src: patientHubDark, alt: "The patient hub in dark mode", caption: "Dark mode, for night shifts" },
      ],
    },
    {
      label: "06 — AN AI SCRIBE THAT FITS THE VISIT",
      intro: "The ambient AI scribe listens to the visit, writes the summary, and turns it into note sections and orders. People wanted it, but the workflow got in the way. We redesigned it end to end, starting from the appointment instead of from a separate tool.",
      screens: [
        { src: scribeOptions, alt: "Choosing between a new recording and two existing summaries", caption: "1. Start from the visit" },
        { src: scribeRecording, alt: "A live recording with transcript lines and an identified second speaker", caption: "2. Consent first, then listen" },
        { src: scribeSummary, alt: "A summary with Simple, Standard and Detailed levels and selectable sections", caption: "3. Shape the summary" },
        { src: scribeOrders, alt: "Detected orders for a rapid strep test, a knee X-ray and ibuprofen, each with a tick box", caption: "4. Approve the orders it found" },
      ],
      call: "The scribe drafts and the provider decides. Recording stays locked until consent is confirmed, and every section and order can be unticked or edited before it reaches the note. That adds a review step on purpose: this output becomes part of a medical record.",
    },
    {
      label: "07 — MAKING IT REPEATABLE",
      intro: "Leading two designers across ten modules, I needed the quality to survive without me reviewing every screen. The design system set the rules. Midway through, I also built our path from Figma to working prototypes over MCP in Replit, with reusable skills that carry those rules, and coached the team through the learning curve.",
      call: "I accepted a learning curve for the team in exchange for a process that lasts. A design change now goes from Figma to a working prototype with a single prompt.",
    },
  ],
  highlights: [],
  outcome: {
    stats: [
      ["8% → 65%", "Of customers rolled out the mobile app, within five months of launch"],
      ["200 → 6,000+", "Customers on the mobile app, from the start of the rollout to today"],
      ["10 MODULES", "Redesigned on shared patterns, from schedule to charge capture"],
      ["3 → 1", "Input behaviors, unified on bottom sheets"],
      ["2 PLATFORMS", "Each native to its own rules, on one design system"],
    ],
    reflection: [
      "Mobile went from a side door to the way most customers work. Downloads climbed with the rollout, and customers who had complained about the old app now use the new one across its modules.",
      "What I take from it: on a legacy product, consistency is a feature. No single screen earned that trust. It came from ten modules behaving the same way, and from a system that keeps them that way.",
    ],
  },
  prototype: {
    src: "prototypes/healthcare-app/index.html",
    title: "Healthcare mobile app, interactive iOS prototype",
    poster: home,
    intro: "This is the working iOS prototype, not a video. Ten modules are wired up, a few shortcuts aren't, and nothing you do in it is saved.",
    tries: [
      "Open Schedule, tap Mario Banderas, then Scribe to record a visit",
      "Tap Patient Hub in the same sheet to see the patient on one screen",
      "Open Settings from the home screen to switch to dark mode",
    ],
  },
};
