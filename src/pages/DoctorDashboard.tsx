import { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { 
  Calendar, 
  Users, 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  XCircle,
  Phone,
  MessageSquare,
  Activity,
  Bell,
  Filter,
  Search
} from 'lucide-react';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  type: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'emergency';
  contact: string;
  notes: string;
}

interface EmergencyPatient {
  id: string;
  name: string;
  condition: string;
  severity: 'critical' | 'urgent' | 'moderate';
  arrivalTime: string;
  location: string;
  vitals: {
    heartRate: number;
    bloodPressure: string;
    temperature: number;
  };
}

const DoctorDashboard = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'appointments' | 'emergency' | 'patients'>('appointments');
  
  const [appointments] = useState<Appointment[]>([
    {
      id: '1',
      patientName: 'Sarah Johnson',
      time: '09:00',
      type: 'Consultation',
      status: 'pending',
      priority: 'medium',
      contact: '(555) 123-4567',
      notes: 'Follow-up for blood pressure monitoring'
    },
    {
      id: '2',
      patientName: 'Michael Chen',
      time: '10:30',
      type: 'Check-up',
      status: 'confirmed',
      priority: 'low',
      contact: '(555) 234-5678',
      notes: 'Annual physical examination'
    },
    {
      id: '3',
      patientName: 'Emily Rodriguez',
      time: '14:00',
      type: 'Urgent Care',
      status: 'pending',
      priority: 'high',
      contact: '(555) 345-6789',
      notes: 'Chest pain, requires immediate attention'
    }
  ]);

  const [emergencyPatients] = useState<EmergencyPatient[]>([
    {
      id: '1',
      name: 'John Williams',
      condition: 'Cardiac Arrest',
      severity: 'critical',
      arrivalTime: '08:45',
      location: 'ER Room 1',
      vitals: {
        heartRate: 45,
        bloodPressure: '80/45',
        temperature: 36.2
      }
    },
    {
      id: '2',
      name: 'Lisa Thompson',
      condition: 'Severe Allergic Reaction',
      severity: 'urgent',
      arrivalTime: '09:15',
      location: 'ER Room 3',
      vitals: {
        heartRate: 120,
        bloodPressure: '140/90',
        temperature: 37.8
      }
    }
  ]);

  const handleAppointmentAction = (appointmentId: string, action: 'accept' | 'decline' | 'complete') => {
    const appointment = appointments.find(apt => apt.id === appointmentId);
    if (appointment) {
      let message = '';
      switch (action) {
        case 'accept':
          message = `Appointment with ${appointment.patientName} confirmed`;
          break;
        case 'decline':
          message = `Appointment with ${appointment.patientName} declined`;
          break;
        case 'complete':
          message = `Appointment with ${appointment.patientName} marked as completed`;
          break;
      }
      
      toast({
        title: "Appointment Updated",
        description: message,
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'emergency':
        return 'bg-destructive text-destructive-foreground';
      case 'high':
        return 'bg-warning text-warning-foreground';
      case 'medium':
        return 'bg-info text-info-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-destructive text-destructive-foreground notification-badge';
      case 'urgent':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-info text-info-foreground';
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Dashboard Header */}
          <section className="bg-primary/5 py-12">
            <div className="container mx-auto px-4 lg:px-6">
              <div className="fade-in">
                <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Doctor <span className="text-gradient-medical">Dashboard</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Manage your appointments, monitor emergency patients, and provide excellent care.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
                <div className="medical-card text-center">
                  <Calendar className="w-8 h-8 text-primary mx-auto mb-2 icon-interactive" />
                  <h3 className="text-2xl font-bold text-foreground">12</h3>
                  <p className="text-muted-foreground">Today's Appointments</p>
                </div>
                <div className="medical-card text-center">
                  <Users className="w-8 h-8 text-info mx-auto mb-2 icon-interactive" />
                  <h3 className="text-2xl font-bold text-foreground">3</h3>
                  <p className="text-muted-foreground">Pending Approvals</p>
                </div>
                <div className="medical-card text-center">
                  <AlertTriangle className="w-8 h-8 text-warning mx-auto mb-2 icon-interactive" />
                  <h3 className="text-2xl font-bold text-foreground">2</h3>
                  <p className="text-muted-foreground">Emergency Patients</p>
                </div>
                <div className="medical-card text-center">
                  <Activity className="w-8 h-8 text-success mx-auto mb-2 icon-interactive" />
                  <h3 className="text-2xl font-bold text-foreground">98%</h3>
                  <p className="text-muted-foreground">Patient Satisfaction</p>
                </div>
              </div>
            </div>
          </section>

          {/* Dashboard Content */}
          <section className="py-12">
            <div className="container mx-auto px-4 lg:px-6">
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-4 mb-8 fade-in-delay">
                <Button
                  onClick={() => setActiveTab('appointments')}
                  variant={activeTab === 'appointments' ? 'default' : 'outline'}
                  className="interactive-hover"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Appointments
                </Button>
                <Button
                  onClick={() => setActiveTab('emergency')}
                  variant={activeTab === 'emergency' ? 'default' : 'outline'}
                  className="interactive-hover"
                >
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Emergency
                  <Badge className="ml-2 bg-destructive text-destructive-foreground notification-badge">
                    2
                  </Badge>
                </Button>
                <Button
                  onClick={() => setActiveTab('patients')}
                  variant={activeTab === 'patients' ? 'default' : 'outline'}
                  className="interactive-hover"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Patients
                </Button>
              </div>

              {/* Appointments Tab */}
              {activeTab === 'appointments' && (
                <div className="space-y-6 fade-in">
                  <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input placeholder="Search appointments..." className="pl-10" />
                    </div>
                    <Select>
                      <SelectTrigger className="w-full md:w-48">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-4">
                    {appointments.map((appointment, index) => (
                      <div
                        key={appointment.id}
                        className="medical-card slide-in-left"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold text-foreground">
                                {appointment.patientName}
                              </h3>
                              <Badge className={getPriorityColor(appointment.priority)}>
                                {appointment.priority}
                              </Badge>
                              <Badge variant="outline">
                                {appointment.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {appointment.time}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone className="w-4 h-4" />
                                {appointment.contact}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {appointment.notes}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            {appointment.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  className="btn-success"
                                  onClick={() => handleAppointmentAction(appointment.id, 'accept')}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleAppointmentAction(appointment.id, 'decline')}
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Decline
                                </Button>
                              </>
                            )}
                            {appointment.status === 'confirmed' && (
                              <Button
                                size="sm"
                                className="btn-medical"
                                onClick={() => handleAppointmentAction(appointment.id, 'complete')}
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Complete
                              </Button>
                            )}
                            <Button size="sm" variant="outline">
                              <MessageSquare className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Emergency Tab */}
              {activeTab === 'emergency' && (
                <div className="space-y-6 fade-in">
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6">
                    <div className="flex items-center gap-2 text-destructive">
                      <Bell className="w-5 h-5 icon-bounce" />
                      <span className="font-medium">Emergency Alert</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {emergencyPatients.length} patients require immediate attention
                    </p>
                  </div>

                  <div className="space-y-4">
                    {emergencyPatients.map((patient, index) => (
                      <div
                        key={patient.id}
                        className="medical-card slide-in-right"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="text-lg font-semibold text-foreground">
                                {patient.name}
                              </h3>
                              <Badge className={getSeverityColor(patient.severity)}>
                                {patient.severity}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Condition</p>
                                <p className="font-medium text-foreground">{patient.condition}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Location</p>
                                <p className="font-medium text-foreground">{patient.location}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Arrival Time</p>
                                <p className="font-medium text-foreground">{patient.arrivalTime}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">Vitals</p>
                                <p className="font-medium text-foreground text-xs">
                                  HR: {patient.vitals.heartRate} | BP: {patient.vitals.bloodPressure} | 
                                  Temp: {patient.vitals.temperature}°C
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button className="btn-medical">
                              <Activity className="w-4 h-4 mr-1" />
                              Attend
                            </Button>
                            <Button variant="outline">
                              <Phone className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Patients Tab */}
              {activeTab === 'patients' && (
                <div className="fade-in">
                  <div className="medical-card p-12 text-center">
                    <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4 icon-float" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      Patient Management
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Access patient records, medical history, and treatment plans.
                    </p>
                    <Button className="btn-medical">
                      View All Patients
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </ThemeProvider>
  );
};

export default DoctorDashboard;