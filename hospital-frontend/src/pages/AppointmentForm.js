import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { Container, Form as BootstrapForm, Button, Spinner } from "react-bootstrap";

const AppointmentForm = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/doctors/")
      .then(response => {
        setDoctors(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching doctors:", error);
        setLoading(false);
      });
  }, []);

  const initialValues = {
    doctor: "",
    date: "",
    time: "",
  };

  const validationSchema = Yup.object({
    doctor: Yup.string().required("Please select a doctor"),
    date: Yup.date().required("Date is required"),
    time: Yup.string().required("Time is required"),
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    const appointmentData = {
      doctor: values.doctor,
      patient: 3,  // For now, hardcoded; Replace with actual logged-in patient ID
      date: values.date,
      time: values.time,
      status: "Pending",
    };

    axios.post("http://127.0.0.1:8000/api/appointments/", appointmentData)
      .then(() => {
        setSuccess(true);
        resetForm();
      })
      .catch((error) => {
        console.error("Error creating appointment:", error);
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  if (loading) {
    return <div className="text-center my-5"><Spinner animation="border" /></div>;
  }

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Book an Appointment</h2>
      {success && <p className="text-success text-center">Appointment booked successfully!</p>}

      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {({ isSubmitting }) => (
          <Form>
            <BootstrapForm.Group className="mb-3">
              <BootstrapForm.Label>Doctor</BootstrapForm.Label>
              <Field as="select" name="doctor" className="form-control">
                <option value="">Select Doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                  {doctor.user.username} - {doctor.specialization}
              </option>
                ))}
              </Field>
              <ErrorMessage name="doctor" component="div" className="text-danger" />
            </BootstrapForm.Group>

            <BootstrapForm.Group className="mb-3">
              <BootstrapForm.Label>Date</BootstrapForm.Label>
              <Field type="date" name="date" className="form-control" />
              <ErrorMessage name="date" component="div" className="text-danger" />
            </BootstrapForm.Group>

            <BootstrapForm.Group className="mb-3">
              <BootstrapForm.Label>Time</BootstrapForm.Label>
              <Field type="time" name="time" className="form-control" />
              <ErrorMessage name="time" component="div" className="text-danger" />
            </BootstrapForm.Group>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Booking..." : "Book Appointment"}
            </Button>
          </Form>
        )}
      </Formik>
    </Container>
  );
};

export default AppointmentForm;
