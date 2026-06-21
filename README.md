# AI-Powered Resume Builder

A modern, professional resume builder web application built with **vanilla HTML, CSS, and JavaScript**. Create, customize, preview, and download beautiful resumes with ease.

## 🌟 Features

### Core Features
- ✨ **Two-Panel Layout** - Real-time form input with live resume preview
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- 🎨 **Multiple Templates** - Modern, Professional, and Minimalist design options
- 🌓 **Dark Mode** - Toggle between light and dark themes with persistent storage
- 💾 **Auto-Save** - Automatically saves your resume data to browser storage
- 📥 **PDF Export** - Download your resume as a professional PDF file
- 🖨️ **Print Support** - Print-optimized resume layout

### Resume Sections
- **Personal Information**
  - Full name, email, phone, address
  - LinkedIn and GitHub profiles
  - Profile photo upload
  
- **Professional Summary** - AI-suggested summaries with customization

- **Education**
  - School/University, degree, field of study
  - Dates and additional information
  - Add unlimited entries

- **Work Experience**
  - Job title, company name, dates
  - Current position indicator
  - Role descriptions and achievements
  - Add unlimited entries

- **Skills**
  - AI-powered skill suggestions
  - Easy add/remove functionality
  - Professional skill display

- **Certifications**
  - Certification name, issuer, dates
  - Credential links
  - Add unlimited entries

- **Projects**
  - Project name, description, technologies
  - Project and GitHub links
  - Multiple project support

- **Languages**
  - Language name and proficiency level
  - Support for multiple languages

### AI Features (Simulated)
- 🤖 **Generate Professional Summary** - AI-suggested summaries based on industry best practices
- 💡 **Generate Skill Suggestions** - Intelligent skill recommendations
- 📝 **Project Description Suggestions** - AI-powered project description templates

### Advanced Features
- ✅ **Form Validation**
  - Required field validation
  - Email format validation
  - Phone number validation
  - Real-time error messages

- 📊 **Resume Completion Indicator**
  - Visual progress bar showing completion percentage
  - Tracks all major sections

- 🔤 **Character Counter**
  - Live character count for professional summary
  - Helps maintain concise descriptions

- 🎯 **Section Collapse/Expand**
  - Minimize sections to reduce clutter
  - Easy navigation through large forms

- 📸 **Profile Image Upload**
  - Drag-and-drop or click to upload
  - Image validation (format and size)
  - Automatic conversion to base64

- ⌨️ **Keyboard Navigation**
  - Full keyboard support
  - Tab navigation through form fields
  - Enter key shortcuts for adding items

### Accessibility
- ♿ **Semantic HTML** - Proper HTML structure
- 🎯 **ARIA Labels** - Descriptive labels for screen readers
- ⌨️ **Keyboard Support** - Full keyboard navigation
- 🔤 **Proper Contrast** - WCAG AA compliant colors

## 🛠️ Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Grid layout, flexbox, animations, transitions
- **JavaScript (ES6+)** - Modern JavaScript with no dependencies
- **Libraries Used**:
  - Font Awesome 6.4.0 - Icons
  - Google Fonts (Inter, Playfair Display) - Typography
  - html2pdf.js - PDF generation and export

## 📋 Project Structure

```
AI-Powered Resume Builder/
├── index.html          # Main HTML file
├── style.css           # Complete styling
├── script.js           # All JavaScript functionality
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required

### Installation

1. **Clone or download** the project files
2. **Open** `index.html` in your web browser
3. **Start building** your resume!

### Usage

1. **Enter Personal Information**
   - Fill in your name, email, phone, and social profiles
   - Upload a professional profile photo (optional)

2. **Add Your Experience**
   - Click "Add Education", "Add Work Experience", etc.
   - Fill in the details for each entry
   - Click the delete button to remove entries

3. **Customize Your Resume**
   - Choose your preferred template (Modern, Professional, or Minimalist)
   - Watch the preview update in real-time
   - Use AI features to generate suggestions

4. **Review and Export**
   - Check the live preview on the right side
   - Toggle dark mode if preferred
   - Download as PDF or print directly

5. **Auto-Save**
   - Your data is automatically saved to browser storage
   - Resume persists across browser sessions
   - Clear data manually with the reset button

## 📱 Responsive Breakpoints

- **Desktop**: Full two-panel layout (1400px+)
- **Tablet**: Stacked layout with single column (768px - 1399px)
- **Mobile**: Optimized single panel view (<768px)

## 🎨 Templates

### Modern Template
- Colorful header with gradient
- Contemporary design
- Perfect for creative professionals

### Professional Template
- Dark header with white text
- Corporate aesthetic
- Ideal for business roles

### Minimalist Template
- Clean, simple design
- Focus on content
- Suitable for any industry

## 💾 Local Storage

The application uses browser localStorage to persist data:
- **Resume Data**: All form inputs and entries
- **Theme Preference**: Light/dark mode selection
- **Auto-Save**: Triggered on every form change

**Note**: Data is stored locally and never sent to any server.

## 📥 PDF Export

The PDF export feature uses `html2pdf.js` library and:
- Maintains formatting from the selected template
- Includes profile image (if uploaded)
- Preserves colors and styling
- A4 page format with 10mm margins
- Optimized for printing

## 🔐 Security & Privacy

- ✅ No data sent to external servers
- ✅ All processing done locally in the browser
- ✅ AI suggestions are pre-defined, not generated by external API
- ✅ No tracking or analytics
- ✅ Safe to use offline

## 🎯 Form Validation Rules

### Required Fields
- Full Name
- Email

### Validation Rules
- **Email**: Must be valid email format (example@domain.com)
- **Phone**: Must match international phone formats
- **URLs**: LinkedIn and GitHub links validated for proper format
- **Dates**: Must be valid date values

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Submit skill/language input |
| `Tab` | Navigate through form fields |
| `Ctrl+P` / `Cmd+P` | Print resume |

## 🐛 Troubleshooting

### Data not saving?
- Check if browser allows localStorage
- Clear browser cache and try again
- Some private browsing modes disable storage

### PDF not downloading?
- Ensure pop-ups are allowed
- Check browser's download permissions
- Try a different browser if issues persist

### Images not uploading?
- File must be an image (JPG, PNG, GIF, WebP)
- Size must be less than 2MB
- Try clearing browser cache

### Print layout broken?
- Use modern browser (Chrome, Firefox, Safari)
- Check print preview settings
- Ensure margins are set correctly

## 💡 Tips for Best Results

1. **Profile Photo**: Use a professional headshot, 200x200px or larger
2. **Professional Summary**: Keep it concise (50-150 words)
3. **Skills**: List 8-15 relevant skills
4. **Experience**: Focus on achievements and impact, not just duties
5. **Template Choice**: Select based on industry (Creative = Modern, Corporate = Professional)
6. **Formatting**: Use consistent date formats (MM/DD/YYYY)
7. **Review**: Proofread carefully before downloading

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ Internet Explorer - Not supported

## 📈 Code Quality

### Best Practices
- ✅ Well-commented code
- ✅ Modular JavaScript functions
- ✅ Responsive CSS with mobile-first approach
- ✅ Semantic HTML structure
- ✅ ES6+ features (arrow functions, template literals, etc.)
- ✅ DRY principle followed throughout
- ✅ Proper error handling and validation

### File Size
- `index.html` - ~10KB
- `style.css` - ~30KB
- `script.js` - ~35KB
- **Total**: ~75KB (uncompressed)

## 🎓 Learning Resources

This project demonstrates:
- Advanced HTML5 form structures
- Complex CSS layouts (Grid, Flexbox)
- DOM manipulation and event handling
- Local storage API usage
- PDF generation with external library
- Form validation and error handling
- Dynamic content rendering
- Responsive design principles
- CSS animations and transitions
- Modern JavaScript patterns

## 🚀 Future Enhancement Ideas

- [ ] Integration with real AI APIs
- [ ] Export to different formats (DOCX, TXT)
- [ ] Multiple resume versions
- [ ] Resume templates gallery
- [ ] Spell check integration
- [ ] ATS-friendly export
- [ ] Resume scoring system
- [ ] Cover letter builder
- [ ] Job matching suggestions
- [ ] Cloud storage integration

## 📄 License

This project is open-source and available for personal and professional use.

## 👨‍💼 Recruiter Notes

This project showcases:

1. **Frontend Development Skills**
   - Professional UI/UX design
   - Responsive web design
   - Modern CSS techniques (Grid, Flexbox, animations)
   - Advanced JavaScript ES6+ patterns

2. **Code Organization**
   - Clean, modular architecture
   - Well-commented code
   - Logical separation of concerns
   - Reusable functions

3. **User Experience**
   - Intuitive interface
   - Real-time feedback
   - Smooth animations
   - Accessibility features

4. **Problem-Solving**
   - Complex form handling
   - Data persistence
   - PDF generation
   - Dynamic content rendering

5. **Browser APIs**
   - LocalStorage
   - FileReader API
   - Canvas/SVG for PDF generation
   - DOM API

## 📞 Support & Contact

For bugs, suggestions, or improvements, feel free to create an issue or submit a pull request.

---

**Built with ❤️ for career success**

*Last Updated: 2024*
