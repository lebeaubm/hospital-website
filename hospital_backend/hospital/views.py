from django.http import HttpResponse, JsonResponse
from rest_framework.permissions import IsAuthenticated
from .models import Doctor, Patient, Appointment
from .serializers import DoctorSerializer, PatientSerializer, AppointmentSerializer


from rest_framework import generics, status, serializers
from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.views import APIView


from .models import User
from .serializers import (
    DoctorSerializer,
    PatientSerializer,
    AppointmentSerializer,
    UserSerializer,
)
from django.contrib.auth import authenticate
from rest_framework import status
from django.contrib.auth.models import User

from rest_framework.permissions import IsAuthenticated
from rest_framework import generics
from .models import Appointment
from .serializers import AppointmentSerializer

from .serializers import RegisterSerializer


# Get list of doctors
class DoctorListView(generics.ListAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer


# Get list of patients
class PatientListView(generics.ListAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer


# Create an appointment
# class AppointmentCreateView(generics.CreateAPIView):
#     queryset = Appointment.objects.all()
#     serializer_class = AppointmentSerializer


class AppointmentListCreateView(generics.ListCreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer


def home(request):
    return HttpResponse(
        "<h1>Welcome to City Hospital</h1><p>The frontend is served separately.</p>"
    )


# class RegisterView(generics.CreateAPIView):
#     queryset = User.objects.all()
#     serializer_class = UserSerializer
#     permission_classes = [AllowAny]


# class RegisterView(APIView):
#     def post(self, request):
#         username = request.data.get("username")
#         password = request.data.get("password")
#         user = User.objects.create_user(username=username, password=password)
#         refresh = RefreshToken.for_user(user)
#         return Response(
#             {"refresh": str(refresh), "access": str(refresh.access_token)},
#             status=status.HTTP_201_CREATED,
#         )

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response(
                {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                     "is_doctor": getattr(user, "is_doctor", False),
                    "is_patient": getattr(user, "is_patient", False),
                },
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")
        user = User.objects.filter(username=username).first()

        if user and user.check_password(password):
            refresh = RefreshToken.for_user(user)
            return Response(
                {
                    "refresh": str(refresh),
                    "access": str(refresh.access_token),
                    "user": {
                        "id": user.id,
                        "username": user.username,
                        "is_doctor": user.is_doctor,
                        "is_patient": user.is_patient,
                    },
                }
            )
        return Response(
            {"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED
        )


# class AppointmentCreateView(generics.CreateAPIView):
#     serializer_class = AppointmentSerializer
#     permission_classes = [IsAuthenticated]

#     def create(self, request, *args, **kwargs):
#         serializer = self.get_serializer(data=request.data)

#         if serializer.is_valid():
#             serializer.save(patient=request.user)
#             return Response(serializer.data, status=status.HTTP_201_CREATED)
#         else:
#             return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# class AppointmentCreateView(generics.CreateAPIView):
#     queryset = Appointment.objects.all()
#     serializer_class = AppointmentSerializer
#     permission_classes = [IsAuthenticated]

    

    # def perform_create(self, serializer):
    #     serializer.save(patient=self.request.user)

# class AppointmentCreateView(generics.CreateAPIView):
#     queryset = Appointment.objects.all()
#     serializer_class = AppointmentSerializer
#     permission_classes = [permissions.IsAuthenticated]

#     def perform_create(self, serializer):
#         try:
#             patient = Patient.objects.get(user=self.request.user)
#             serializer.save(patient=patient)
#         except Patient.DoesNotExist:
#             raise serializers.ValidationError("No patient profile associated with this user.")

# class MyAppointmentsView(generics.ListAPIView):
#     serializer_class = AppointmentSerializer
#     permission_classes = [IsAuthenticated]

#     def get_queryset(self):
#         return Appointment.objects.filter(patient=self.request.user)
    

class AppointmentCreateView(generics.CreateAPIView):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        try:
            patient = Patient.objects.get(user=request.user)
        except Patient.DoesNotExist:
            return Response({"error": "No patient linked to this user."}, status=status.HTTP_400_BAD_REQUEST)

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(patient=patient)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

class MyAppointmentsView(APIView):
    def get(self, request):
        return Response({"message": "This will list your appointments."})