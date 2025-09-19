import { useState } from 'react';
import { Moon, Sun, Menu, X, Heart, User, Stethoscope } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userType, setUserType] = useState<'patient' | 'doctor'>('patient');
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const patientNavItems = [
    { name: 'Home', href: '/' },
    { name: 'Doctors', href: '/doctors' },
    { name: 'Appointments', href: '/appointments' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const doctorNavItems = [
    { name: 'Dashboard', href: '/doctor-dashboard' },
    { name: 'My Patients', href: '/patients' },
    { name: 'Schedule', href: '/schedule' },
    { name: 'Emergency', href: '/emergency' },
  ];

  const navItems = userType === 'patient' ? patientNavItems : doctorNavItems;

  const handleUserTypeChange = (type: 'patient' | 'doctor') => {
    setUserType(type);
    setIsMenuOpen(false);
  };

  const isActiveRoute = (href: string) => {
    if (href === '/' && userType === 'patient') {
      return location.pathname === '/';
    }
    return location.pathname === href;
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-md border-b border-border z-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 interactive-hover">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-foreground icon-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MediCare Plus</h1>
              <p className="text-xs text-muted-foreground">Healthcare Excellence</p>
            </div>
          </Link>

          {/* User Type Selector */}
          <div className="hidden lg:flex items-center space-x-4">
            <Select value={userType} onValueChange={handleUserTypeChange}>
              <SelectTrigger className="w-32">
                <SelectValue>
                  <div className="flex items-center gap-2">
                    {userType === 'patient' ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Stethoscope className="w-4 h-4" />
                    )}
                    <span className="capitalize">{userType}</span>
                  </div>
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="patient">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Patient
                  </div>
                </SelectItem>
                <SelectItem value="doctor">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />
                    Doctor
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`nav-link font-medium ${
                  isActiveRoute(item.href)
                    ? 'text-primary'
                    : 'text-foreground hover:text-primary'
                }`}
              >
                {item.name}
                {item.name === 'Emergency' && userType === 'doctor' && (
                  <Badge className="ml-2 bg-destructive text-destructive-foreground notification-badge text-xs">
                    2
                  </Badge>
                )}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-9 h-9 p-0 interactive-hover"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Emergency Button */}
            <Button className="hidden md:flex btn-medical">
              Emergency
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden w-9 h-9 p-0"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border slide-up">
            {/* Mobile User Type Selector */}
            <div className="mb-4">
              <Select value={userType} onValueChange={handleUserTypeChange}>
                <SelectTrigger className="w-full">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      {userType === 'patient' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Stethoscope className="w-4 h-4" />
                      )}
                      <span className="capitalize">{userType} View</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="patient">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Patient View
                    </div>
                  </SelectItem>
                  <SelectItem value="doctor">
                    <div className="flex items-center gap-2">
                      <Stethoscope className="w-4 h-4" />
                      Doctor View
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-left font-medium py-2 transition-colors duration-200 ${
                    isActiveRoute(item.href)
                      ? 'text-primary'
                      : 'text-foreground hover:text-primary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {item.name}
                    {item.name === 'Emergency' && userType === 'doctor' && (
                      <Badge className="bg-destructive text-destructive-foreground notification-badge text-xs">
                        2
                      </Badge>
                    )}
                  </div>
                </Link>
              ))}
              <Button className="btn-medical mt-4 w-full">
                Emergency
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;