# Kuza Elimu Digital Skills Hub - Prototype

A lightweight, mobile-friendly static website prototype for a digital learning platform designed for teenage mothers and rural youth in Rwanda.

## 🎯 Project Overview

**Kuza Elimu** means "Start Learning" in Kinyarwanda. This prototype demonstrates how rural learners can access flexible digital skills training, complete assessments, earn verified badges, and obtain certificates that employers can trust.

### Key Features:
- ✅ **Responsive Design** - Works on all devices (mobile-first)
- ✅ **Offline-First Concept** - Designed for low-resource environments
- ✅ **Simple UI** - Clean, minimal, accessibility-friendly
- ✅ **Verified Credentials** - Digital certificates with QR codes
- ✅ **Free & Lightweight** - No backend required, pure static HTML/CSS/JS

---

## 📁 Project Structure

```
Micro-learning/
├── index.html          # Home Page - Learning Modules
├── quiz.html          # Assessment & Quiz Page
├── results.html       # Performance & Results Page
├── support.html       # Support & Help Page
├── styles.css         # Global styles for all pages
├── script.js          # JavaScript for interactivity
└── README.md          # This file
```

---

## 🌐 Pages Overview

### 1. **Home Page** (`index.html`)
- Platform title and description
- Search functionality for courses
- 4 course cards (Smartphone Skills, English, Computer Basics, Digital Marketing)
- "Start Learning" buttons for each course
- Offline access badges
- Platform features section

**Interactive Features:**
- Search bar filters courses in real-time
- Course cards are hover-responsive
- Mobile-friendly layout

---

### 2. **Assessment & Quiz Page** (`quiz.html`)
- 5 multiple-choice questions covering digital skills topics
- Questions about: smartphone safety, data saving, digital marketing, online safety, professional profiles
- Real-time form validation
- Submission button that calculates score

**Interactive Features:**
- Radio buttons for answer selection
- Pass/fail indicator (70% needed to pass)
- Displays score percentage
- Success message for passed quizzes
- "Try Again" option to retake quiz

---

### 3. **Performance & Results Page** (`results.html`)
- Learner profile display
- Progress tracker showing completed modules and scores
- Statistics overview (modules completed, average score, badges earned)
- **Earned Badges** with verification badges (📱, 🇬🇧, 💻, 📊)
- **Digital Certificate** with:
  - Learner name
  - Skills completed with scores
  - QR code placeholder for verification
  - Unique certificate ID
  - "Verified by Instructor" label
  - Download & Share buttons
- Trust & verification features section

**Key Elements:**
- Professional certificate design
- Visual hierarchy showing completed vs. locked badges
- Emphasizes employer trust and credential verification

---

### 4. **Support Page** (`support.html`)
- Support options cards (Facilitator contact, FAQs, Course Help)
- **Contact Form** with:
  - Name field
  - Message textarea
  - Submit button
  - Success confirmation
- Local facilitator information
- Office hours display
- 6 FAQs covering common questions
- Additional resources section

**Interactive Features:**
- Form validation
- Success message after submission
- "Scroll to FAQs" button
- Responsive form layout

---

## 🎨 Design Features

### Color Scheme
- **Primary Green**: `#4CAF50` - Trust, growth, learning
- **Primary Light**: `#C8E6C9` - Soft, welcoming
- **Dark Green**: `#388E3C` - Authority, verification
- **Light Gray**: `#F5F5F5` - Clean background
- **White**: `#FFFFFF` - Content areas

### Typography
- Clean, modern sans-serif font family
- Clear hierarchy with proper sizing
- Best readability on mobile devices

### Navigation
- Sticky navigation bar on all pages
- Visual active page indicator
- Quick links to all 4 main pages

---

## 📱 Responsive Design

The website uses a **mobile-first approach**:
- **Small devices (320px)**: Single column layout, optimized touch targets
- **Tablets (768px)**: 2-column layouts for cards and grids
- **Desktop (1024px)**: Full multi-column layouts
- **All devices**: Touch-friendly buttons and forms

### Mobile Optimizations:
- Larger font sizes on small screens (16px for inputs to prevent iOS zoom)
- Full-width buttons on mobile
- Stacked layouts that expand on larger screens
- Optimized image sizing (emojis used instead of heavy graphics)

---

## 🔧 How to Use

### Option 1: Open in Browser
1. Extract/clone the project to a folder
2. Double-click `index.html` to open in your default browser
3. Or right-click → Open with → Select your preferred browser

### Option 2: Local Server (Recommended)
For better performance, run a local server:

**Using Python 3:**
```bash
python -m http.server 8000
# Visit: http://localhost:8000
```

**Using Python 2:**
```bash
python -m SimpleHTTPServer 8000
# Visit: http://localhost:8000
```

**Using Node.js (http-server):**
```bash
npx http-server
# Visit: http://localhost:8080
```

### Option 3: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"
4. Browser opens automatically with live reload

---

## ✨ Interactive Features

### Search Functionality
- Type in the search bar to filter courses
- Search works on course titles and descriptions
- Real-time filtering as you type

### Quiz System
- Select answers with radio buttons
- Click "Submit Quiz" button
- Automatic score calculation
- Pass threshold: 70%
- Can retake quiz by refreshing

### Contact Form
- Fill in name and message
- Form validates fields
- Shows success confirmation
- (In production, would send to server)

### Navigation
- Active page indicator in navbar
- Current page link is underlined/highlighted
- One-click navigation to any page

---

## 🎓 Sample Data

### Learner Profile
- **Name**: Grace Uwase
- **Location**: Rural Kigali, Rwanda
- **Status**: 3 modules completed
- **Average Score**: 86%
- **Badges**: 3 earned

### Sample Course Scores
- Basic Smartphone Skills: 85%
- English for Beginners: 82%
- Computer Basics: 90%
- Digital Marketing: In Progress (65%)

### Sample Certificate
- Contains learner name, completed skills, and QR code
- Certificate ID: KE-2024-0847
- Unique identifier for verification

---

## 💡 Design Principles

### 1. **Low-Resource Friendly**
- No heavy frameworks or libraries
- Pure HTML, CSS, JavaScript
- Minimal file sizes
- Works offline once loaded

### 2. **Accessibility**
- Semantic HTML structure
- ARIA labels for form inputs
- Clear visual hierarchy
- High contrast colors
- Readable font sizes

### 3. **User-Centered**
- Clear call-to-action buttons
- Straightforward navigation
- Minimal, clean interface
- Trusted verification badges
- Local facilitator support emphasized

### 4. **Trust & Verification**
- Prominent "Verified by Instructor" badges
- QR code for credential verification
- Unique certificate IDs
- Clear employer value proposition

---

## 📝 Code Comments

All HTML files include detailed comments explaining:
- Section purposes (navigation, main content, footer)
- Form elements and validation
- Interactive components
- Data structures

CSS file includes comments for:
- Color variables and theming
- Component styles (buttons, cards, forms)
- Responsive breakpoints
- Utility classes

JavaScript file includes comments for:
- Function purposes
- Event listeners
- Form handling
- Quiz calculation logic

---

## 🚀 Future Enhancements

This prototype can be enhanced with:
- Backend server for data persistence
- User authentication & login
- Real quiz database
- PDF certificate generation
- Email notifications
- Mobile app wrapper
- Offline sync when reconnected
- Multi-language support (Kinyarwanda, French)
- Video course content
- Real grading system
- Payment integration (if needed)

---

## 🔒 File Manifest

| File | Purpose | Size |
|------|---------|------|
| `index.html` | Home page with courses | ~8KB |
| `quiz.html` | Quiz/assessment page | ~7KB |
| `results.html` | Results & certificates | ~12KB |
| `support.html` | Support & FAQ page | ~10KB |
| `styles.css` | All styling (responsive) | ~20KB |
| `script.js` | Interactive features | ~6KB |
| **TOTAL** | Complete prototype | ~63KB |

**All files combined are under 65KB** - extremely lightweight and fast-loading!

---

## 📋 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Android)
- ✅ IE 11 (with some limitations)

---

## 🌍 Localization

The prototype is currently in English. To localize:
1. Replace text strings with translated versions
2. Update form labels and placeholders
3. Adjust certificate text
4. Modify course descriptions

### Sample Kinyarwanda Translations
- Home = Ibanze
- Quiz = Igihekegezweho
- Results = Ibisubizo
- Support = Inkungu
- Learn = Kuza Elimu

---

## 📞 Supporting Information

### For Learners
- Navigate to support page for FAQs
- Contact local facilitator for personalized help
- Learn at your own pace
- Download courses for offline access

### For Facilitators
- Provide this link to learners
- Customize facilitator information in support page
- Track learner progress (in future backend)
- Verify certificates using QR codes

### For Employers
- Scan QR code on certificate to verify
- Use certificate ID to cross-check
- Badge system shows specific skills
- Verified credentials from trusted platform

---

## 📄 License

This prototype is provided as-is for educational and demonstration purposes. Feel free to use, modify, and adapt it for your learning platform.

---

## ✅ Testing Checklist

- [x] All pages load correctly
- [x] Navigation works on all pages
- [x] Search functionality filters courses
- [x] Quiz calculation works
- [x] Form validation works
- [x] Responsive design on mobile
- [x] Responsive design on tablet
- [x] Responsive design on desktop
- [x] All links are functional
- [x] Styling is consistent
- [x] Colors are accessible
- [x] Mobile-friendly forms (16px font)
- [x] No JavaScript errors

---

## 🎯 Getting Started

1. **Option A - Quick Test:**
   - Double-click `index.html`
   - Click through all pages
   - Try the search bar
   - Take the quiz
   - View results & certificate

2. **Option B - Tell a Friend:**
   - Share the folder with other learners
   - They can open in their browser
   - Works on smartphones and computers

3. **Option C - Deploy Online:**
   - Upload to a web server (GitHub Pages, Netlify, etc.)
   - Share link with learners
   - Works as a fully functional platform

---

## 📞 Support

For questions or suggestions about this prototype:
- Contact your local facilitator
- Visit the Support page within the app
- Review the FAQs section

---

**Made with ❤️ for learners in rural Rwanda**
*Kuza Elimu Digital Skills Hub - Empowering Youth Through Digital Education*
