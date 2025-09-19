from django.urls import path, include
from .views import DoctorListView, PatientListView, AppointmentCreateView, home, AppointmentListCreateView, RegisterView, LoginView
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from django.contrib import admin
from .views import AppointmentCreateView, MyAppointmentsView


urlpatterns = [
   path('', home, name='home'),  # Homepage route
    path('doctors/', DoctorListView.as_view(), name='doctor-list'),
    path('patients/', PatientListView.as_view(), name='patient-list'),
    path('appointments/', AppointmentListCreateView.as_view(), name='appointment-list-create'),

    path('auth/', include('hospital.auth_urls')),  
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    
    
    path('my-appointments/', MyAppointmentsView.as_view()),
    

]
