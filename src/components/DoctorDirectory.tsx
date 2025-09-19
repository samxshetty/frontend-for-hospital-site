import { useState } from 'react';
import { Search, Star, Phone, MapPin, Filter, Calendar, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

// Import doctor images
import doctorCardiologist from '@/assets/doctor-cardiologist.jpg';
import doctorNeurologist from '@/assets/doctor-neurologist.jpg';
import doctorPediatrician from '@/assets/doctor-pediatrician.jpg';
import doctorOrthopedic from '@/assets/doctor-orthopedic.jpg';
import doctorDermatologist from '@/assets/doctor-dermatologist.jpg';
import doctorGeneral from '@/assets/doctor-general.jpg';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  experience: string;
  rating: number;
  reviews: number;
  image: string;
  availability: string;
  phone: string;
  location: string;
  languages: string[];
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialization: "Cardiology",
    experience: "12 years",
    rating: 4.9,
    reviews: 234,
    image: doctorCardiologist,
    availability: "Mon-Fri, 9:00-17:00",
    phone: "(555) 123-4567",
    location: "Wing A, Floor 3",
    languages: ["English", "Spanish"]
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialization: "Neurology",
    experience: "15 years",
    rating: 4.8,
    reviews: 189,
    image: doctorNeurologist,
    availability: "Mon-Thu, 8:00-16:00",
    phone: "(555) 234-5678",
    location: "Wing B, Floor 2",
    languages: ["English", "Mandarin"]
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatrics",
    experience: "8 years",
    rating: 4.9,
    reviews: 156,
    image: doctorPediatrician,
    availability: "Tue-Sat, 10:00-18:00",
    phone: "(555) 345-6789",
    location: "Wing C, Floor 1",
    languages: ["English", "Spanish"]
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialization: "Orthopedics",
    experience: "18 years",
    rating: 4.7,
    reviews: 203,
    image: doctorOrthopedic,
    availability: "Mon-Fri, 7:00-15:00",
    phone: "(555) 456-7890",
    location: "Wing A, Floor 2",
    languages: ["English"]
  },
  {
    id: 5,
    name: "Dr. Lisa Thompson",
    specialization: "Dermatology",
    experience: "10 years",
    rating: 4.8,
    reviews: 127,
    image: doctorDermatologist,
    availability: "Wed-Sun, 11:00-19:00",
    phone: "(555) 567-8901",
    location: "Wing B, Floor 3",
    languages: ["English", "French"]
  },
  {
    id: 6,
    name: "Dr. Robert Davis",
    specialization: "General Practice",
    experience: "20 years",
    rating: 4.6,
    reviews: 98,
    image: doctorGeneral,
    availability: "Mon-Fri, 8:00-16:00",
    phone: "(555) 678-9012",
    location: "Wing C, Floor 2",
    languages: ["English"]
  }
];

const DoctorDirectory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [filteredDoctors, setFilteredDoctors] = useState(doctors);

  const specializations = ['All', ...new Set(doctors.map(doctor => doctor.specialization))];

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterDoctors(term, selectedSpecialization);
  };

  const handleSpecializationFilter = (specialization: string) => {
    setSelectedSpecialization(specialization);
    filterDoctors(searchTerm, specialization);
  };

  const filterDoctors = (term: string, specialization: string) => {
    let filtered = doctors;

    if (term) {
      filtered = filtered.filter(doctor =>
        doctor.name.toLowerCase().includes(term.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(term.toLowerCase())
      );
    }

    if (specialization !== 'All') {
      filtered = filtered.filter(doctor => doctor.specialization === specialization);
    }

    setFilteredDoctors(filtered);
  };

  const handleBookAppointment = (doctorName: string) => {
    // For multi-page setup, we could navigate to appointments page with doctor pre-selected
    // For now, scroll to appointments section if on same page
    const appointmentSection = document.querySelector('#appointments');
    if (appointmentSection) {
      appointmentSection.scrollIntoView({ behavior: 'smooth' });
      // Set the selected doctor in the form (this would require state management in a real app)
      setTimeout(() => {
        const doctorSelect = document.querySelector('select[name="doctor"]') as HTMLSelectElement;
        if (doctorSelect) {
          doctorSelect.value = doctorName;
        }
      }, 500);
    }
  };

  return (
    <section id="doctors" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Expert <span className="text-gradient-medical">Doctors</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet our team of highly qualified medical professionals dedicated to providing 
            exceptional healthcare services with compassion and expertise.
          </p>
        </div>

        {/* Search and Filter Controls */}
        <div className="mb-12 fade-in-delay">
          <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search doctors by name or specialization..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* Specialization Filter */}
            <div className="flex items-center gap-2 flex-wrap md:min-w-0">
              <Filter className="w-5 h-5 text-muted-foreground" />
              {specializations.map((spec) => (
                <Button
                  key={spec}
                  variant={selectedSpecialization === spec ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleSpecializationFilter(spec)}
                  className="whitespace-nowrap"
                >
                  {spec}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="medical-card fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Doctor Image */}
              <div className="relative mb-4">
                <img
                  src={doctor.image}
                  alt={`Dr. ${doctor.name} - ${doctor.specialization} specialist`}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div className="absolute top-3 right-3">
                  <Badge className="bg-success text-success-foreground">
                    Available
                  </Badge>
                </div>
              </div>

              {/* Doctor Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-primary font-medium">{doctor.specialization}</p>
                  <p className="text-sm text-muted-foreground">{doctor.experience} experience</p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 font-medium">{doctor.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({doctor.reviews} reviews)
                  </span>
                </div>

                {/* Contact Info */}
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4" />
                    <span>{doctor.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{doctor.location}</span>
                  </div>
                </div>

                {/* Languages */}
                <div className="flex gap-1 flex-wrap">
                  {doctor.languages.map((lang) => (
                    <Badge key={lang} variant="secondary" className="text-xs">
                      {lang}
                    </Badge>
                  ))}
                </div>

                {/* Availability */}
                <div className="pt-2 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-3">
                    <span className="font-medium">Available:</span> {doctor.availability}
                  </p>
                  <Button
                    onClick={() => handleBookAppointment(doctor.name)}
                    className="w-full btn-medical interactive-hover"
                  >
                    <Calendar className="w-4 h-4 mr-2 icon-interactive" />
                    Book Appointment
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No doctors found matching your search criteria.
            </p>
            <Button
              onClick={() => {
                setSearchTerm('');
                setSelectedSpecialization('All');
                setFilteredDoctors(doctors);
              }}
              variant="outline"
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default DoctorDirectory;