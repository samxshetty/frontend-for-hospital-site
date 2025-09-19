# 🏥 IEEE Website — Doctors & Hospitals Frontend  

A modern, responsive **frontend-only web application** built with **React, Vite, and Tailwind CSS**, designed for the **IEEE Pixel Perfection Frontend Coding Challenge**.  

The website provides a professional portal for hospitals/doctors with appointment booking, doctor directory, and smooth UI/UX interactions.  

---

## ✨ Features  

- 🧑‍⚕️ **Doctor Directory** — view doctors with name, specialization, and contact options  
- 📅 **Appointment Booking** — book appointments with validation  
- 🔍 **Search & Filter** — find doctors by department or name  
- 🌙 **Dark Mode Toggle** — light/dark theme switch  
- 🔔 **Toast Notifications** — confirm appointments (Sonner)  
- 💬 **Tooltips** — extra hints for better UX (Radix UI)  
- 📱 **Responsive Design** — works seamlessly across desktop, tablet, and mobile  
- 🎨 **Pixel-Perfect UI** — Tailwind + Lucide icons for a clean, professional look  

---

## ⚡ Tech Stack  

- **Frontend Framework**: React 18 + Vite 7  
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer  
- **Routing**: React Router DOM  
- **State/Data**: TanStack React Query  
- **Forms**: React Hook Form  
- **Icons**: Lucide React  
- **Notifications**: Sonner  
- **Tooltips**: Radix UI Tooltip  
- **Dark Mode**: next-themes  

---

## 📦 Modules / Dependencies  

### Core  
```bash
npm install react react-dom react-router-dom
```

### Data & Forms  
```bash
npm install @tanstack/react-query react-hook-form
```

### UI / Styling  
```bash
npm install lucide-react sonner @radix-ui/react-tooltip next-themes
```

### Dev Tools  
```bash
npm install -D vite @vitejs/plugin-react-swc typescript @types/react @types/react-dom tailwindcss postcss autoprefixer
```

### One-Line Install  
```bash
npm install react react-dom react-router-dom @tanstack/react-query react-hook-form lucide-react sonner @radix-ui/react-tooltip next-themes
npm install -D vite @vitejs/plugin-react-swc typescript @types/react @types/react-dom tailwindcss postcss autoprefixer
```

---

## 🚀 Getting Started  

### 1. Clone the repo  
```bash
git clone <your-repo-url>
cd IEEE-Website
```

### 2. Install dependencies  
```bash
npm install
```

### 3. Run development server  
```bash
npm run dev
```

### 4. Build for production  
```bash
npm run build
npm run preview
```

---

## 🗂️ Project Structure  

```
src/
 ├─ components/
 │   └─ ui/
 │       ├─ toaster.tsx
 │       ├─ sonner.tsx
 │       └─ tooltip.tsx
 ├─ pages/
 │   ├─ PatientPortal.tsx
 │   ├─ DoctorDashboard.tsx
 │   └─ NotFound.tsx
 ├─ App.tsx
 ├─ main.tsx
 ├─ index.css
 └─ App.css
```

---

## 🏆 Competition Context  

This project was built as part of the **Pixel Perfection: Frontend Coding Challenge (IEEE SB NMAMIT)** to demonstrate:  
- UI polish  
- Frontend interactivity  
- Responsiveness  
- Creative features  

---

## 👨‍💻 Authors

**Samridh S Shetty**  
First-year ISE student @ NMAMIT, Nitte  

**Diganth S S**  
First-year AI-ML student @ NMAMIT, Nitte  
