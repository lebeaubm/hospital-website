from rest_framework import serializers
from .models import User, Doctor, Patient, Appointment
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import IntegrityError

# class UserSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = User
#         fields = ['id', 'username', 'email', 'is_patient', 'is_doctor']


# User Serializer put fields into the database
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', "email", 'password', 'is_doctor', 'is_patient']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password'],
            email=validated_data['email'],
            is_doctor=validated_data.get('is_doctor', False),
            is_patient=validated_data.get('is_patient', False),
        )
        return user

class DoctorSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    
    class Meta:
        model = Doctor
        fields = '__all__'

class PatientSerializer(serializers.ModelSerializer):
    user = UserSerializer()
    
    class Meta:
        model = Patient
        fields = '__all__'

class AppointmentSerializer(serializers.ModelSerializer):
    # doctor = serializers.PrimaryKeyRelatedField(queryset=Doctor.objects.all())
    # patient = serializers.PrimaryKeyRelatedField(queryset=Patient.objects.all())

    class Meta:
        model = Appointment
        fields = '__all__'
       
        # fields = ['id', 'doctor', 'patient', 'date', 'time', 'status']
        read_only_fields = ['patient']  # THIS LINE IS CRITICAL

#might be a duplicate

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    # email optional for demo
    email = serializers.EmailField(required=False, allow_blank=True)
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ("username", "email", "password", "is_doctor", "is_patient")

    def validate(self, attrs):
        # require at least one role (tweak to your preference)
        if not attrs.get("is_doctor") and not attrs.get("is_patient"):
            raise serializers.ValidationError("Select at least one role (doctor or patient).")
        return attrs

    def validate_password(self, value):
        # show friendly messages if too short/weak
        validate_password(value)
        return value

    def create(self, validated_data):
        try:
            return User.objects.create_user(
                username=validated_data["username"],
                email=validated_data.get("email", ""),  # <- optional, avoids KeyError
                password=validated_data["password"],
                is_doctor=validated_data.get("is_doctor", False),
                is_patient=validated_data.get("is_patient", False),
            )
        except IntegrityError:
            # e.g., duplicate username
            raise serializers.ValidationError({"username": "This username is already taken."})














