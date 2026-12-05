# NOOR30

# UI/UX DESIGN SPECIFICATION

## DESIGN.md — Version 1.0

**Project Name:** NOOR30  
**Tagline:** 30 Days of Worship & Spiritual Growth  
**Design Type:** Modern Islamic Productivity Dashboard  
**Platform:** Web Application + Android PWA  
**Languages:** Somali & English  
**Theme:** Light & Dark  
**Primary Design:** Mobile-First Responsive Design

---

# 1. DESIGN VISION

NOOR30 must have a modern, professional, peaceful, and elegant Islamic-inspired interface.

The design should encourage users to maintain their daily worship activities through a simple and organized experience.

The interface must be:

- Professional and modern.
- Clean and minimal.
- Easy to understand.
- Peaceful and comfortable.
- Responsive on all screen sizes.
- Consistent across all application pages.
- Easy to use for beginners.

Avoid excessive decorations, unnecessary animations, and crowded layouts.

**Design philosophy:**

Simple interface + Clear information + Easy daily tracking.

# 2. BRAND IDENTITY

## 2.1 Application Name

NOOR30

## 2.2 Tagline

30 Days of Worship & Spiritual Growth

## 2.3 Logo Direction

Create a professional Islamic-inspired logo.

Logo concept:

- Crescent moon.
- Minimal geometric Islamic pattern.
- Elegant typography.
- NOOR30 wordmark.
- Simple and recognizable icon.

The logo must work on:

- Login screen.
- Sidebar.
- Dashboard.
- Android app icon.
- Splash screen.
- Browser tab.

Avoid complicated illustrations and excessive Islamic patterns.

# 3. COLOR SYSTEM

Use the following official brand palette.

## 3.1 Primary Colors

| Color           | Hex     | Usage                           |
| --------------- | ------- | ------------------------------- |
| Emerald Green   | #0F766E | Primary buttons and highlights  |
| Deep Navy       | #0F172A | Main headings and dark elements |
| Gold            | #D4AF37 | Small accents and achievements  |
| White           | #FFFFFF | Main light background           |
| Light Surface   | #F8FAFC | Cards and sections              |
| Dark Background | #111827 | Dark mode background            |

## 3.2 Additional UI Colors

| Color      | Hex     | Usage                        |
| ---------- | ------- | ---------------------------- |
| Success    | #16A34A | Completed activities         |
| Warning    | #D97706 | Partial progress             |
| Danger     | #DC2626 | Errors and missed activities |
| Muted Text | #64748B | Secondary text               |
| Border     | #E2E8F0 | Card borders                 |

## 3.3 Color Rules

- Emerald Green is the main brand color.
- Deep Navy is used for strong text and contrast.
- Gold must be used sparingly.
- White and Light Surface create a clean interface.
- Success, Warning, and Danger colors must communicate status clearly.
- Maintain readable contrast in both themes.

# 4. TYPOGRAPHY

Use a modern and readable typography system.

## 4.1 English Typography

Preferred fonts:

- Inter
- Poppins
- system-ui fallback

## 4.2 Somali Typography

Use Inter or another readable sans-serif font.

## 4.3 Arabic Typography

Use:

- Amiri
- Noto Naskh Arabic
- serif fallback

Arabic text must support right-to-left direction.

## 4.4 Font Sizes

| Element         | Size    |
| --------------- | ------- |
| Main Page Title | 24–28px |
| Section Heading | 18–20px |
| Card Heading    | 16px    |
| Body Text       | 14–16px |
| Secondary Text  | 12–13px |
| Main Counter    | 30–40px |

Use consistent font weights and line heights.

# 5. LAYOUT SYSTEM

The application uses a responsive dashboard layout.

## 5.1 Desktop Layout

Use:

- Fixed-width sidebar.
- Top navigation bar.
- Main content area.
- Responsive card grid.

Recommended sidebar width: 250px.

Recommended topbar height: 68px.

Main content should have comfortable spacing and a maximum width suitable for large displays.

## 5.2 Tablet Layout

- Collapsible sidebar.
- Two-column card layout where appropriate.
- Comfortable touch targets.

## 5.3 Mobile Layout

- Compact topbar.
- Sidebar replaced with mobile navigation.
- Single-column cards.
- Full-width content.
- Bottom navigation for important sections.
- Touch-friendly controls.

Avoid horizontal scrolling.

# 6. SIDEBAR DESIGN

The desktop sidebar must include:

**Top Section**

- NOOR30 logo.
- Application name.
- Challenge label.

**Navigation**

1. Dashboard
2. Daily Tracker
3. Calendar
4. History
5. Statistics
6. Reports
7. Notifications
8. Settings

**Bottom Section**

- User profile.
- Logout button.

Requirements:

- Active navigation item uses Emerald Green.
- Use simple consistent icons.
- Include clear labels.
- Provide hover states.
- Support collapsed navigation on smaller screens.

# 7. TOPBAR DESIGN

The topbar must contain:

- Current page title.
- Current challenge day.
- Language switcher.
- Light/Dark toggle.
- Notification icon.
- User profile menu.

The topbar must remain clean and not contain unnecessary controls.

# 8. LOGIN & REGISTRATION DESIGN

## 8.1 Login Screen

Design a professional centered login interface.

Elements:

- NOOR30 logo.
- Welcome heading.
- Short tagline.
- Username field.
- Password field.
- Remember Me checkbox.
- Login button.
- Registration link.

## 8.2 Registration Screen

Elements:

- NOOR30 logo.
- Create Account heading.
- Full Name.
- Username.
- Password.
- Confirm Password.
- Register button.
- Login link.

Design requirements:

- Clean form layout.
- Clear field labels.
- Visible validation errors.
- Password visibility toggle.
- Mobile-friendly layout.

# 9. DASHBOARD DESIGN

The dashboard is the most important screen.

## 9.1 Welcome Section

Display:

- Greeting message.
- User name.
- Current date.
- Current challenge day.
- NOOR30 branding.

Example:

"Assalamu Alaikum"

"Welcome back!"

"Day 12 of 30"

## 9.2 Challenge Progress Card

Display:

- 30-day challenge progress.
- Current challenge day.
- Remaining days.
- Progress percentage.
- Circular or horizontal progress indicator.

## 9.3 Daily Progress Card

Display:

- Completed activities.
- Incomplete activities.
- Daily completion percentage.
- Progress bar.

## 9.4 Worship Summary Cards

Create summary cards for:

- Taaj Dhikr.
- Salawat Ibrahimiyyah.
- Istighfar.
- Surah Al-Baqarah.
- Daily Dua.
- Quran Reading.
- Five Daily Prayers.
- Daily Adhkar.

Each card should contain:

- Simple icon.
- Activity name.
- Progress.
- Status.
- Quick action.

## 9.5 Additional Dashboard Sections

- Today's Prayer Summary.
- Quran Reading Summary.
- Recent Activity.
- Quick Actions.

Do not overload the dashboard with too many charts.

# 10. DAILY TRACKER DESIGN

The Daily Tracker should provide a clear way to manage all daily worship activities.

## 10.1 Page Header

Display:

- Daily Tracker title.
- Selected date.
- Challenge day.
- Daily completion percentage.

## 10.2 Activity Cards

Each activity card should have:

- Activity icon.
- Activity title.
- Short description.
- Target.
- Current progress.
- Completion status.
- Action controls.

## 10.3 Digital Counter Design

For Taaj Dhikr, Salawat Ibrahimiyyah, and Istighfar:

Display:

- Arabic text where applicable.
- Large readable counter.
- Target value.
- Progress bar.
- Increment button.
- Decrement button.
- Reset action with confirmation.

The increment button must be large enough for comfortable mobile use.

## 10.4 Prayer Tracker Design

Display five individual prayer cards:

- Fajr.
- Dhuhr.
- Asr.
- Maghrib.
- Isha.

Each card should contain independent tracking controls for:

- Prayer performed.
- Within prayer time.
- Congregation.
- Sunnah.
- Post-prayer Dua.

Use clear checkboxes or toggles.

Do not combine separate prayer requirements into one checkbox.

## 10.5 Quran Reading Design

Display:

- Surah name input.
- Page or verse input.
- Reading notes.
- Save progress button.
- Reading history.

# 11. CALENDAR DESIGN

Create a clean monthly calendar view.

Each challenge date should have a clear status indicator:

- Green: Completed.
- Amber: Partially Completed.
- Red: Missed.
- Blue or outlined: Current Day.
- Gray: Upcoming.

Users must be able to select a day and open its detailed tracking record.

Provide a simple status legend.

# 12. HISTORY DESIGN

The History page should display previously saved activity records.

Include:

- Date.
- Challenge day.
- Completed activities.
- Incomplete activities.
- Daily progress percentage.

Provide date filters and activity filters.

Use a clean table on desktop and cards on mobile.

# 13. STATISTICS DESIGN

The Statistics page should present progress clearly.

Recommended visualizations:

1. Overall challenge progress.
2. Daily completion trend.
3. Activity completion comparison.
4. Prayer tracking summary.
5. Quran reading progress.
6. Dhikr progress.

Use simple charts and progress bars.

Every chart must have:

- Clear title.
- Readable labels.
- Appropriate values.
- Responsive sizing.

Avoid unnecessary decorative charts.

# 14. REPORTS DESIGN

The Reports page must provide a simple reporting interface.

Report categories:

- Daily Report.
- Weekly Report.
- 30-Day Report.
- Prayer Report.
- Quran Report.
- Dhikr Report.
- Activity Report.

Provide export controls:

- JSON Backup.
- JSON Restore.
- CSV Export.
- PDF Export.
- Print.

Use confirmation messages for restore operations.

# 15. NOTIFICATIONS DESIGN

Create a simple Notifications Settings page.

Display:

- Enable/Disable Notifications.
- Morning Reminder.
- Afternoon Reminder.
- Evening Reminder.
- Night Reminder.
- Incomplete Activities Reminder.

Each reminder should have:

- Enable toggle.
- Time selector.
- Activity preferences where relevant.

Display a clear explanation:

"Notifications work locally. Scheduled notifications may not work when the application is completely closed."

Do not display push notification settings or backend configuration.

# 16. SETTINGS DESIGN

Organize settings into clear sections.

## 16.1 Account Settings

- Full Name.
- Username.
- Change Password.
- Logout.

## 16.2 Appearance

- Light Mode.
- Dark Mode.

## 16.3 Language

- Somali.
- English.

## 16.4 Challenge Settings

- Challenge Start Date.
- Challenge Duration.
- Salawat Daily Target.

The challenge duration remains 30 days.

## 16.5 Data Management

- Export Backup.
- Import Backup.
- Clear Data with confirmation.

# 17. LIGHT & DARK MODE DESIGN

Both themes must use the same layout and component structure.

## Light Mode

- White main background.
- Light gray card surfaces.
- Emerald Green primary actions.
- Deep Navy headings.
- Dark readable body text.

## Dark Mode

- #111827 main background.
- Dark card surfaces.
- Light readable text.
- Emerald Green primary actions.
- Gold accents used sparingly.
- Subtle borders.

Save the selected theme locally.

# 18. MOBILE RESPONSIVE DESIGN

The mobile experience must be treated as a first-class design target.

Requirements:

- Single-column layout.
- Bottom navigation.
- Large counter controls.
- Touch-friendly buttons.
- Compact cards.
- Responsive forms.
- Readable Arabic text.
- No horizontal overflow.
- Appropriate spacing.

Test the interface at:

- 360px width.
- 390px width.
- 430px width.
- Tablet width.
- Desktop width.

# 19. COMPONENT DESIGN SYSTEM

Create reusable components.

Required components:

- Primary Button.
- Secondary Button.
- Icon Button.
- Input Field.
- Select Field.
- Checkbox.
- Toggle Switch.
- Activity Card.
- Counter Card.
- Progress Bar.
- Progress Circle.
- Statistic Card.
- Calendar Day.
- Notification Card.
- Modal Dialog.
- Toast Message.
- Empty State.
- Loading State.

All components must use consistent:

- Colors.
- Border radius.
- Spacing.
- Typography.
- Hover states.
- Focus states.
- Disabled states.

# 20. INTERACTION & MICRO-ANIMATIONS

Use subtle animations only.

Examples:

- Button hover transition.
- Smooth progress bar updates.
- Small card hover effects.
- Modal fade transitions.
- Navigation transitions.

Animation duration should generally be between 150ms and 250ms.

Avoid excessive motion.

Respect reduced-motion preferences.

# 21. ACCESSIBILITY

Requirements:

- Clear labels for form fields.
- Keyboard navigation.
- Visible focus indicators.
- Sufficient color contrast.
- Accessible button names.
- Readable font sizes.
- Proper heading hierarchy.
- Arabic text direction support.
- Do not rely on color alone to communicate status.

# 22. PWA DESIGN REQUIREMENTS

NOOR30 must feel like a native Android application when installed.

Requirements:

- Standalone display mode.
- Custom app icon.
- Splash screen.
- Consistent brand colors.
- Responsive mobile interface.
- Offline-ready screens.
- Touch-friendly navigation.

# 23. DESIGN QUALITY RULES

1. Keep the interface clean and professional.
2. Use the official NOOR30 brand colors.
3. Maintain consistent spacing.
4. Avoid excessive gradients.
5. Avoid excessive shadows.
6. Avoid unnecessary decorative elements.
7. Use simple and meaningful icons.
8. Maintain readable Arabic text.
9. Make every screen responsive.
10. Prioritize usability over decoration.
11. Keep Light and Dark Mode consistent.
12. Do not invent features outside SPEC.md.
13. Do not begin coding until the design is reviewed and approved.

# 24. DESIGN APPROVAL CHECKLIST

Before development, review:

- [ ] NOOR30 logo and branding.
- [ ] Color palette.
- [ ] Typography.
- [ ] Login screen.
- [ ] Registration screen.
- [ ] Dashboard.
- [ ] Daily Tracker.
- [ ] Digital Counters.
- [ ] Prayer Tracker.
- [ ] Calendar.
- [ ] History.
- [ ] Statistics.
- [ ] Reports.
- [ ] Notifications.
- [ ] Settings.
- [ ] Light Mode.
- [ ] Dark Mode.
- [ ] Mobile layouts.
- [ ] Accessibility.

---

**END OF DESIGN SPECIFICATION — NOOR30 VERSION 1.0**
