import { ArrowRight, Shield, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-medical.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Modern medical facility with professional healthcare team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient opacity-85"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <div className="fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Your Health,{' '}
              <span className="text-gradient-medical">Our Priority</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed fade-in-delay">
              Experience world-class healthcare with our team of expert doctors and 
              state-of-the-art medical facilities. Your wellness journey starts here.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 fade-in-delay">
            <Link to="/appointments">
              <Button className="btn-medical text-lg px-8 py-4 h-auto w-full sm:w-auto">
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5 icon-interactive" />
              </Button>
            </Link>
            <Link to="/doctors">
              <Button
                variant="outline"
                className="text-lg px-8 py-4 h-auto border-white text-white hover:bg-white hover:text-primary w-full sm:w-auto interactive-hover"
              >
                Our Doctors
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto fade-in-delay">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 medical-card">
              <Shield className="w-8 h-8 text-accent mb-3 mx-auto icon-float" />
              <h3 className="text-2xl font-bold text-white mb-2">25+</h3>
              <p className="text-white/80">Years of Excellence</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 medical-card">
              <Users className="w-8 h-8 text-accent mb-3 mx-auto icon-bounce" />
              <h3 className="text-2xl font-bold text-white mb-2">50+</h3>
              <p className="text-white/80">Expert Doctors</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 medical-card">
              <Clock className="w-8 h-8 text-accent mb-3 mx-auto icon-pulse" />
              <h3 className="text-2xl font-bold text-white mb-2">24/7</h3>
              <p className="text-white/80">Emergency Care</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;