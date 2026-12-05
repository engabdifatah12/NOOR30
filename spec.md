# NOOR30

## SOFTWARE REQUIREMENTS SPECIFICATION (SPEC.md)

**Project Name:** NOOR30  
**Tagline:** 30 Days of Worship & Spiritual Growth  
**Version:** 1.4  
**Project Type:** Islamic Worship & Habit Tracker  
**Platform:** Web Application + Android PWA  
**Architecture:** Frontend Only  
**Storage:** LocalStorage  
**Languages:** Somali & English  
**Theme:** Light & Dark  
**Challenge Duration:** 30 Days  
**Status:** Requirements Specification

---

# 1. PROJECT OVERVIEW

NOOR30 is a modern Islamic daily worship tracking application designed to help users maintain consistent worship habits throughout a fixed 30-day challenge in September.

The application allows users to create local accounts, track daily Islamic worship activities, monitor progress, review their history, and generate reports.

The application must work offline and store user information locally on their devices.

## 1.1 Project Objectives

- Help users maintain consistent daily worship.
- Track daily Islamic worship activities.
- Monitor progress during the 30-day challenge.
- Provide daily, weekly, and monthly reports.
- Support multiple local user accounts.
- Provide simple local reminders.
- Support Android installation as a PWA.
- Work offline without a backend.

# 2. BRAND IDENTITY

## 2.1 Official App Name

**NOOR30**

## 2.2 Tagline

30 Days of Worship & Spiritual Growth

## 2.3 Brand Meaning

NOOR means light. The number 30 represents the 30-day Islamic worship challenge.

## 2.4 Brand Colors

| Color           | Hex     | Usage                      |
| --------------- | ------- | -------------------------- |
| Emerald Green   | #0F766E | Primary brand color        |
| Deep Navy       | #0F172A | Headings and dark elements |
| Gold            | #D4AF37 | Highlights and accents     |
| White           | #FFFFFF | Light background           |
| Dark Background | #111827 | Dark mode                  |
| Light Surface   | #F8FAFC | Cards and sections         |

## 2.5 Branding Requirements

- Use NOOR30 as the official application name.
- Display the NOOR30 logo on the login screen.
- Use the app logo as the PWA icon.
- Display the brand name in the dashboard.
- Maintain consistent branding throughout the application.
- Use the tagline on the welcome screen and appropriate introductory sections.

# 3. TECHNOLOGY STACK

## 3.1 Frontend

- HTML5
- CSS3
- Vanilla JavaScript

## 3.2 Storage

- LocalStorage
- JSON data structures
- Web Crypto API for password hashing

## 3.3 PWA Technologies

- Web App Manifest
- Service Worker
- Cache API
- Browser Notifications API

## 3.4 Architecture Rules

- No React.
- No Vue.
- No Angular.
- No Vite.
- No PHP.
- No MySQL.
- No backend.
- No cloud database.
- No notification server.

All core application functionality must work locally.

# 4. CHALLENGE CONFIGURATION

The challenge has a fixed 30-day duration.

- Challenge Month: September.
- Start Date: Configurable fixed September date.
- Duration: 30 consecutive days.
- End Date: Start Date + 29 days.
- All users follow the same challenge dates.

The application must calculate:

- Current challenge day.
- Remaining days.
- Completed days.
- Partially completed days.
- Missed days.
- Overall challenge progress.

# 5. USER AUTHENTICATION

The application must support multiple local user accounts.

## 5.1 Registration

Fields:

- Full Name
- Username
- Password
- Confirm Password

## 5.2 Login

Fields:

- Username
- Password
- Remember Me

## 5.3 Account Features

- Register account.
- Login.
- Logout.
- Switch account.
- Remember login locally.
- Separate records for each account.

## 5.4 Security Requirements

- Never store plain-text passwords.
- Use Web Crypto API with PBKDF2 and unique salts.
- Validate credentials locally.
- Separate each account's data.

**Security limitation:** This is local authentication, not server-grade security. A person with access to the device and browser storage may inspect local data. There is no cloud account recovery.

# 6. DAILY WORSHIP ACTIVITIES

The application must contain eight main daily activity categories.

## 6.1 Taaj Dhikr — 100 Times

Arabic text:

لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ

Requirements:

- Display Arabic text.
- Digital counter.
- Daily target: 100.
- Increase and decrease controls.
- Daily counter reset for a new challenge day.
- Completion percentage.

## 6.2 Salawat Ibrahimiyyah

Requirements:

- Display Salawat Ibrahimiyyah.
- Digital counter.
- User-defined daily target.
- Increase and decrease controls.
- Daily progress percentage.

## 6.3 Istighfar

Requirements:

- Daily target: 500.
- Digital counter.
- Progress percentage.
- Completion status.

## 6.4 Surah Al-Baqarah

Requirements:

- Daily completion checklist.
- Completed or incomplete status.
- Daily history.

## 6.5 Daily Dua

Requirements:

- Daily Dua checklist.
- Completed or incomplete status.
- Maintain daily history.

## 6.6 Quran Reading

Requirements:

- Record Quran reading progress.
- Record Surah name.
- Record page number or verse.
- Allow reading notes.
- Display daily reading history.

## 6.7 Five Daily Prayers

Track:

1. Fajr
2. Dhuhr
3. Asr
4. Maghrib
5. Isha

Each prayer must have independent tracking options:

- Prayer performed.
- Prayer performed within its time.
- Prayer performed in congregation.
- Sunnah prayers completed.
- Post-prayer Dua completed.

Do not automatically mark these options complete when only the main prayer is marked complete.

## 6.8 Daily Adhkar

Track:

- Morning Adhkar.
- Evening Adhkar.
- Sleeping Adhkar.
- Other daily Adhkar.

Each category must have an independent completion status.

# 7. DASHBOARD

The dashboard must display:

- Welcome message.
- User name.
- NOOR30 logo.
- Current challenge day.
- Overall challenge progress.
- Today's completion percentage.
- Completed activities.
- Incomplete activities.
- Remaining days.
- Daily activity summary.
- Prayer summary.
- Quran progress.
- Quick access to daily activities.

Dashboard information must update automatically when records change.

# 8. DAILY TRACKER

The Daily Tracker is the main application feature.

Requirements:

- Display all eight activity categories.
- Display digital counters where required.
- Display completion status.
- Allow users to update activities.
- Save changes automatically.
- Maintain independent records for each date.
- Display daily progress.

# 9. CALENDAR

The calendar must display all 30 challenge days.

Status indicators:

- Completed Day.
- Partially Completed Day.
- Missed Day.
- Current Day.
- Upcoming Day.

Users must be able to select a date and review its activities.

# 10. HISTORY & STATISTICS

Maintain complete local activity history.

Statistics include:

- Total completed activities.
- Daily completion percentage.
- Weekly completion percentage.
- 30-day completion percentage.
- Activity-specific statistics.
- Prayer tracking statistics.
- Quran reading history.
- Dhikr counter history.

All statistics must be calculated from saved records.

# 11. SIMPLE LOCAL NOTIFICATIONS

NOOR30 must provide simple local reminders.

**Important:** Notifications must not require a backend, notification server, or internet connection for basic operation.

## 11.1 Reminder Categories

- Morning Reminder.
- Afternoon Reminder.
- Evening Reminder.
- Night Reminder.
- Incomplete Activities Reminder.

## 11.2 Notification Settings

Users must be able to:

- Enable or disable notifications.
- Set reminder times.
- Enable or disable individual reminder categories.
- Select activities for reminders.
- Save reminder preferences per local account.

## 11.3 Smart Reminder Behavior

- Remind users about incomplete activities.
- Stop reminders for activities once completed.
- Avoid repetitive notifications.
- Do not remind users about completed activities.
- Use simple, privacy-friendly notification messages.

## 11.4 Technical Requirements

Use:

- Browser Notifications API.
- JavaScript.
- LocalStorage.
- Service Worker where supported.

Request notification permission before sending notifications.

## 11.5 Technical Limitation

Without a backend or push service, scheduled notifications cannot be guaranteed while the browser and application are completely closed.

Local reminders should work while the application is open. Background behavior depends on browser and operating-system support.

The application must not claim that closed-app reminders are guaranteed.

# 12. REPORTS

The application must generate reports from locally stored activity records.

## 12.1 Report Types

- Daily Report.
- Weekly Report.
- Full 30-Day Report.
- Activity-Specific Report.
- Prayer Report.
- Quran Reading Report.
- Dhikr Report.

## 12.2 Export Options

- JSON Backup.
- JSON Restore.
- CSV Export.
- PDF Export.
- Print Report.

## 12.3 Report Information

Reports should include:

- User name.
- Challenge start date.
- Challenge end date.
- Completed days.
- Partially completed days.
- Missed days.
- Overall progress.
- Activity completion statistics.
- Prayer statistics.
- Quran reading history.

# 13. LANGUAGE SUPPORT

The application must support:

- Somali.
- English.

Requirements:

- Language switcher.
- Translated navigation.
- Translated buttons.
- Translated activity names.
- Translated notifications.
- Translated reports.
- Save language preference locally.

Arabic worship texts must display correctly in both languages.

# 14. LIGHT & DARK MODE

The application must provide:

- Light Mode.
- Dark Mode.
- Theme toggle.
- Save theme preference locally.
- Readable text contrast.
- Consistent colors.

Use the NOOR30 brand colors appropriately in both themes.

# 15. ANDROID PWA SUPPORT

NOOR30 must be installable as a Progressive Web App.

Requirements:

- Web App Manifest.
- Service Worker.
- App icons.
- App name and short name.
- Splash screen support.
- Standalone display mode.
- Responsive mobile interface.
- Offline caching.

## 15.1 Offline Functionality

The following features must work offline after the application has been loaded and cached:

- Local registration and login.
- Dashboard.
- Daily Tracker.
- Digital Counters.
- Calendar.
- History.
- Statistics.
- Reports.
- Theme settings.
- Language settings.
- Local reminders while the application is open.

# 16. DATA MANAGEMENT

All application data must be stored locally.

## 16.1 Stored Data

- User accounts.
- User preferences.
- Daily activities.
- Counter records.
- Prayer records.
- Quran reading records.
- Calendar history.
- Notification settings.
- Theme preferences.
- Language preferences.

## 16.2 Backup & Restore

Users must be able to:

- Export account data as JSON.
- Import a JSON backup.
- Restore previous records.
- Validate imported data.
- Confirm before replacing existing data.

Backups should include activity history and settings.

# 17. USER INTERFACE REQUIREMENTS

The interface must be:

- Professional.
- Modern.
- Clean.
- Simple.
- Mobile-first.
- Responsive.
- Easy to navigate.

## 17.1 Main Navigation

1. Dashboard
2. Daily Tracker
3. Calendar
4. History
5. Statistics
6. Reports
7. Notifications
8. Settings
9. Logout

## 17.2 Dashboard Components

- Welcome section.
- Challenge progress card.
- Daily progress card.
- Activity summary.
- Prayer summary.
- Quran progress.
- Quick action buttons.

# 18. RESPONSIVE DESIGN

Support:

- Android phones.
- Tablets.
- Desktop computers.
- Laptop screens.

Requirements:

- Mobile navigation.
- Responsive cards.
- Responsive tables.
- Touch-friendly buttons.
- Readable Arabic text.
- No horizontal overflow on mobile.

# 19. PROJECT FOLDER STRUCTURE

```text
noor30/
│
├── index.html
├── manifest.json
├── sw.js
├── SPEC.md
├── DESIGN.md
├── agents.md
├── README.md
│
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   ├── responsive.css
│   │   └── themes.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── storage.js
│   │   ├── dashboard.js
│   │   ├── tracker.js
│   │   ├── counters.js
│   │   ├── calendar.js
│   │   ├── history.js
│   │   ├── statistics.js
│   │   ├── reports.js
│   │   ├── notifications.js
│   │   ├── language.js
│   │   ├── theme.js
│   │   └── settings.js
│   │
│   └── images/
│       ├── logo.png
│       ├── icon-192.png
│       └── icon-512.png
│
└── data/
    └── translations.js
```

# 20. PERFORMANCE & RELIABILITY

Requirements:

- Fast loading.
- No unnecessary external dependencies.
- Offline-first architecture.
- Reliable local storage.
- Validate user inputs.
- Handle missing or invalid data.
- Confirm destructive actions.
- Display clear success and error messages.

# 21. TESTING REQUIREMENTS

Test the following:

- Registration.
- Login and logout.
- Multiple local accounts.
- Account data separation.
- Daily activity tracking.
- Dhikr counters.
- Prayer tracking.
- Quran reading records.
- Calendar status.
- Statistics calculations.
- Notification permission and settings.
- Notification behavior while the app is open.
- Language switching.
- Light and Dark Mode.
- JSON backup and restore.
- CSV and PDF exports.
- PWA installation.
- Offline functionality.
- Mobile responsiveness.

# 22. DEVELOPMENT WORKFLOW

Development must follow this order:

## PHASE 1 — SPECIFICATION

- Review SPEC.md.
- Confirm requirements.
- Approve the specification.

## PHASE 2 — DESIGN

- Prepare DESIGN.md.
- Define colors and typography.
- Design dashboard.
- Design navigation.
- Design activity cards.
- Design mobile layouts.
- Review and approve the design before coding.

## PHASE 3 — DEVELOPMENT

- Build HTML structure.
- Implement CSS.
- Implement JavaScript functionality.
- Implement LocalStorage.
- Implement PWA support.

## PHASE 4 — TESTING

- Test all features.
- Fix bugs.
- Test offline behavior.
- Test mobile and desktop layouts.

## PHASE 5 — DEPLOYMENT

- Prepare for static hosting.
- Configure HTTPS.
- Verify PWA installation.
- Verify offline functionality.

# 23. FINAL PROJECT RULES

1. Follow SPEC.md strictly.
2. Do not start coding before design approval.
3. Do not introduce unnecessary frameworks.
4. Use HTML, CSS, and Vanilla JavaScript only.
5. Do not add a backend or database.
6. Do not add a notification server or push notification system.
7. Store user data locally.
8. Keep code clean and modular.
9. Make the application responsive.
10. Support Somali and English.
11. Support Light and Dark Mode.
12. Make the application work offline.
13. Do not remove requested features without approval.
14. Test all features before deployment.
15. Use NOOR30 as the official application name and branding.

---

**END OF SPECIFICATION — NOOR30 VERSION 1.4**
