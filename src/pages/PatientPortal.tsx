import { ThemeProvider } from 'next-themes';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import DoctorDirectory from '@/components/DoctorDirectory';
import AppointmentForm from '@/components/AppointmentForm';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const PatientPortal = () => {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <DoctorDirectory />
          <AppointmentForm />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  );
};

export default PatientPortal;