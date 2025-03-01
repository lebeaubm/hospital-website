# from rest_framework import generics
# from rest_framework.permissions import IsAuthenticated
# from .models import Doctor, Patient, Appointment
# from .serializers import DoctorSerializer, PatientSerializer, AppointmentSerializer

# # Get list of doctors
# class DoctorListView(generics.ListAPIView):
#     queryset = Doctor.objects.all()
#     serializer_class = DoctorSerializer

# # Get list of patients
# class PatientListView(generics.ListAPIView):
#     queryset = Patient.objects.all()
#     serializer_class = PatientSerializer
#     permission_classes = [IsAuthenticated]  # Only logged-in users can view

# # Create an appointment
# class AppointmentCreateView(generics.CreateAPIView):
#     queryset = Appointment.objects.all()
#     serializer_class = AppointmentSerializer
#     permission_classes = [IsAuthenticated]  # Only logged-in users can book


from rest_framework import generics
from django.http import HttpResponse
from rest_framework.permissions import IsAuthenticated
from .models import Doctor, Patient, Appointment
from .serializers import DoctorSerializer, PatientSerializer, AppointmentSerializer

# Get list of doctors
class DoctorListView(generics.ListAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer

# Get list of patients
class PatientListView(generics.ListAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer

# Create an appointment
class AppointmentCreateView(generics.CreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    
class AppointmentListCreateView(generics.ListCreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    

def home(request):
    return HttpResponse("<h1>Welcome to City Hospital</h1><p>The frontend is served separately.</p>")