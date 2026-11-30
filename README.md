# Nethra SS. — Digital Portfolio
## EdBytes Full Stack Development Internship — Milestone 2

A responsive, high-craft personal portfolio website built with semantic HTML5, modern CSS3, and vanilla JavaScript. Featuring an editorial Y2K aesthetic, custom interactive card decks, a Donald Knuth interactive quote, a 3D profile cube experience, and dedicated About and Projects sections tailored for EdBytes Milestone 2.

---

## 🚀 How to Run the Website Locally

This is a pure frontend project with zero external dependencies, build tools, or package installations required.

### Method 1: Direct File Launch (Quickest)
1. Navigate to the `FINAL-SUBMISSION` directory.
2. Double-click `index.html` to open it in your default web browser (Chrome, Edge, Firefox, Safari).

### Method 2: Local HTTP Server (Recommended)
Running through a local web server ensures optimal loading of local image assets and fonts.

#### Using Python (Built-in)
Open a terminal inside the `FINAL-SUBMISSION` folder and execute:
```bash
python -m http.server 8000
```
Then visit [`http://localhost:8000`](http://localhost:8000) in your web browser.

#### Using Node.js (npx serve or http-server)
```bash
npx serve .
```

#### Using VS Code Live Server
1. Open the `FINAL-SUBMISSION` folder in VS Code.
2. Right-click `index.html` and click **"Open with Live Server"**.

---

## 📋 EdBytes Milestone 2 Requirements Checklist

| Requirement | Implementation Details | Status |
| :--- | :--- | :---: |
| **1. Personal About Section** | Replaced placeholder text with Nethra S's verified introduction: B.E. Computer Science and Engineering student at Sri Shakthi College of Engineering and Technology, Coimbatore, currently working as Full Stack Development Intern at EdBytes. Highlighted web development, programming, and building practical technology solutions. | ✅ Complete |
| **2. Project Card** | Implemented dedicated `<section id="projects">` featuring the student prototype project **"VoiceLink – Multilingual Communication Platform"** with speech-to-text and vice versa translation, emergency assistance capabilities even when offline, fallback emergency texts, status badge, tags, and semantic `.card` styling. | ✅ Complete |
| **3. Responsive Design** | Verified layout, typography, navigation, and spacing across Desktop (1440 × 900), Tablet (768 × 1024), and Mobile (375 × 812). Zero horizontal overflow. | ✅ Complete |
| **4. Final Evidence & Artifacts** | Included genuine `screenshot-desktop.png` (1440 × 900), `screenshot-mobile.png` (375 × 812), full-page screenshots, `README.md`, and `submission-note.md`. | ✅ Complete |

---

## 📁 File Structure

```text
FINAL-SUBMISSION/
├── index.html                   # Main semantic HTML structure
├── style.css                    # Complete CSS styles, animations & responsive media queries
├── script.js                    # Core interactive features (cursor, cards, 3D cube, quote)
├── app.js                       # EdBytes companion script
├── README.md                    # Project documentation and run guide
├── submission-note.md           # Milestone reflection, changes, learning & test notes
├── PASS-CHECKLIST.md            # Verified EdBytes pass checklist
├── screenshot-desktop.png       # Desktop viewport screenshot (1440 × 900)
├── screenshot-mobile.png        # Mobile viewport screenshot (375 × 812)
├── screenshot-desktop-full.png  # Full-length desktop capture
├── screenshot-mobile-full.png   # Full-length mobile capture
└── assets/                      # Image assets
    ├── designer.jpeg
    ├── developer.jpeg
    └── explorer.jpeg
```

---

## 🎨 Visual Identity & Technical Highlights
- **Palette**: Dark paper `#171719`, warm ink `#F0E9DC`, accent red `#F04438`, cobalt blue `#4267F5`, silver `#ADB5C4`, gold `#C6A45D`.
- **Typography**: `Playfair Display` (serif headlines), `Space Grotesk` (card headers & symbols), `DM Sans` (body copy), `DM Mono` (meta kickers & tags).
- **Interactive Features**: Custom dual-ring cursor, 3D interactive card tilt and graphic burst, pointer-reactive Donald Knuth quote, and a 4-face 3D profile cube with modal detail views.
