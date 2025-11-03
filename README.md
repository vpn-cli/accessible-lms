# Accessible LMS

An accessible Learning Management System built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Multi-question Accessibility Questionnaire**: Collects user preferences for:

  - Color perception (color blindness type and contrast needs)
  - Reading comfort (font type, letter spacing, motion reduction, text-to-speech)
  - UI preferences (button size, text size, animation toggle)

- **Student Profile Management**:
  - Personal profile with editable information
  - Track progress across all subjects
  - Persistent storage of student data

- **Subject Modules**: Physics, Chemistry, and Biology
  - Individual topic tracking and progress monitoring
  - Topic completion system with sequential learning
  - Color-coded and icon-labeled modules for accessibility
  - Interactive learning experience

- **Personalized Dashboard**: Adapts to user preferences:

  - Font and spacing for dyslexic users
  - Color contrast and palette for color-blind users
  - Layout and button sizing for general accessibility
  - Display of subject progress and quick access

- **Accessibility Features**:
  - Semantic HTML and ARIA labels
  - WCAG-compliant contrast ratios
  - Keyboard navigation support
  - Screen reader friendly
  - Adjustable text sizes
  - Configurable button sizes
  - Motion reduction options
  - Text-to-speech functionality
  - Colorblind-friendly design patterns

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

- `app/` - Next.js app directory with pages and layout
  - `app/subjects/` - Subject-specific pages (Physics, Chemistry, Biology)
  - `app/dashboard/` - Main dashboard page
- `components/` - React components
  - `DashboardContent.tsx` - Main dashboard with profile and subjects
  - `TextToSpeechButton.tsx` - Text-to-speech functionality
  - `AccessibilityQuestionnaire.tsx` - User preference questionnaire
- `contexts/` - React Context providers
  - `AccessibilityContext.tsx` - Accessibility settings management
  - `StudentContext.tsx` - Student profile and progress tracking
- `app/globals.css` - Global styles with accessibility utilities

## Accessibility Standards

This application follows WCAG 2.1 Level AA guidelines and includes:

- Minimum 4.5:1 contrast ratio for text
- Keyboard-accessible navigation
- Screen reader compatibility
- Focus indicators
- Semantic HTML structure
- ARIA labels where needed
