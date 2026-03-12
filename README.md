# 🌟 Futuristic Career Discovery App

An AI-powered career discovery platform that helps users explore and find personalized career paths tailored to their skills, interests, and goals.

## ✨ Features

- **🔐 User Authentication** — Secure login to save and track your career journey
- **🎯 Domain Selection** — Choose from Technology, Healthcare, Business, and Creative domains
- **🛠️ Profile Builder** — Build your profile by selecting skills, interests, and uploading your resume (PDF/DOCX supported)
- **🤖 AI Recommendation Engine** — Get personalized career recommendations based on your profile
- **💬 AI Chat Mentor** — Interactive chat mentor that provides career guidance and answers your questions
- **📊 Career Detail Pages** — In-depth insights into each career path including required skills, salary ranges, and growth outlook
- **📈 Analysis Dashboard** — Visualize your skills and career fit with interactive charts

## 🛠️ Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS 4 + Radix UI + MUI
- **Animations:** Motion (Framer Motion)
- **Charts:** Recharts
- **Routing:** React Router 7
- **Resume Parsing:** pdfjs-dist + Mammoth (PDF & DOCX support)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/kopathy7/Futuristic-Career-Discovery-.git
cd Futuristic-Career-Discovery-

# Install dependencies
npm install

# Start the development server
npm run dev
```

## 📂 Project Structure

```
src/
├── app/
│   ├── data/           # Domain-specific career data (Technology, Healthcare, Business, Creative)
│   └── pages/          # Application pages
│       ├── LoginPage.tsx
│       ├── DomainSelectionPage.tsx
│       ├── ProfileBuilderPage.tsx
│       ├── RecommendationDashboard.tsx
│       ├── CareerDetailPage.tsx
│       ├── ChatMentorPage.tsx
│       ├── ProfilePage.tsx
│       └── AnalysisPage.tsx
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).