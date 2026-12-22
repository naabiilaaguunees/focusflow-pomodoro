
# FocusFlow — Pomodoro Timer

A responsive productivity application built with
Vanilla JavaScript, HTML5, and CSS3.

FocusFlow helps users improve concentration, manage
work sessions, and track daily productivity through
the Pomodoro Technique.

## Features

- Customizable Pomodoro timer.
- Focus, Short Break, and Long Break modes.
- Start, Pause, Resume, and Reset controls.
- Timestamp-based countdown calculations.
- Dynamic SVG circular progress indicator.
- Automatic session transitions.
- Long breaks after every four completed focus sessions.
- Completion alerts using the Web Audio API.
- Custom duration settings with input validation.
- Daily productivity dashboard.
- Completed session and focus time tracking.
- Daily goal progress visualization.
- Persistent settings and statistics using localStorage.
- Light and dark themes.
- System color scheme detection.
- Responsive design for desktop, tablet, and mobile.
- Keyboard navigation and reduced-motion support.

## Screenshots

### Light Mode

![Light Mode](assets/screenshots/light-mode.png)

### Dark Mode

![Dark Mode](assets/screenshots/dark-mode.png)

### Timer Settings

![Timer Settings](assets/screenshots/settings.png)

### Mobile Interface

![Mobile Interface](assets/screenshots/mobile.png)

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic application structure |
| CSS3 | Styling and responsive layout |
| JavaScript ES Modules | Application logic |
| SVG | Circular progress visualization |
| Web Audio API | Session completion alerts |
| LocalStorage | Client-side data persistence |
| Node.js | Automated testing environment |
| Node Test Runner | Unit testing |
| Git | Version control |
| GitHub Pages | Static web deployment |

## Application Architecture

The application follows a modular architecture
based on separation of responsibilities.

| Module | Responsibility |
|---|---|
| app.js | Application state and DOM interaction |
| timer.js | Timer calculations and validation |
| audio.js | Audio initialization and completion alerts |
| stats.js | Productivity statistics and goal tracking |
| storage.js | Data persistence and recovery |
| theme.js | Theme detection and management |

This architecture improves maintainability,
code reuse, and testability.

## Project Structure

```text
focusflow-pomodoro/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── timer.js
│   ├── audio.js
│   ├── stats.js
│   ├── storage.js
│   └── theme.js
├── assets/
│   └── screenshots/
├── tests/
│   ├── timer.test.js
│   ├── stats.test.js
│   ├── storage.test.js
│   ├── theme.test.js
│   └── helpers.js
├── package.json
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- A modern web browser.
- A local HTTP server, such as VS Code Live Server.
- Node.js 22 or higher for automated testing.

### Running Locally

1. Clone this repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html using the Live Server extension.
4. Start a focus session and explore the available
   settings and productivity features.

No external runtime dependencies or build
process are required.

## Testing and Quality Assurance

The project includes automated tests using the
built-in Node.js test runner and strict assertions.

### Run the tests

```bash
npm test
```

### Automated Test Results

| Module | Passed | Failed |
|---|---:|---:|
| Timer | 14 | 0 |
| Productivity statistics | 6 | 0 |
| LocalStorage | 8 | 0 |
| Theme management | 5 | 0 |
| Total | 33 | 0 |

### Manual Regression Testing

A final regression test suite was executed
to validate the application's core functionality,
responsive layout, accessibility, and browser
integration.

- Automated tests: 33/33 passed.
- Manual regression tests: 16/16 passed.
- Combined test results: 49/49 passed.

![Automated Test Results](assets/screenshots/test-results.png)

### Testing Techniques

- Unit testing.
- Functional testing.
- Regression testing.
- Boundary value analysis.
- Negative testing.
- Mock-based testing.
- Test isolation.
- Fault injection.

## Data Persistence

FocusFlow uses localStorage to preserve timer
preferences, daily productivity statistics,
theme preferences, and Pomodoro cycle progress.

Data is stored locally in the user's browser.

Daily statistics reset when a new local calendar
day begins.

## Current Limitations

- Data is not synchronized across devices.
- Previous daily statistics are not retained.
- Active countdown sessions are not restored
  after refreshing the page.
- Audio playback may be affected by browser
  restrictions.

## Future Improvements

- Weekly and monthly productivity analytics.
- Custom daily goals.
- Session history.
- Browser notifications.
- Optional cloud synchronization.

## Author

Nabila Lagunes

Computer Systems Engineering graduate with
interests in software development, frontend
engineering, and software quality assurance.

## Project Status

Version 1.0.0 — Core implementation and testing completed.

## Live Demo

[Launch FocusFlow](https://naabiilaaguunees.github.io/focusflow-pomodoro/)