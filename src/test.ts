import prisma from "./lib/prisma";

import { searchPatients } from "./patients/patients.service";

import { listDoctorsBySpecialty } from "./doctors/doctors.service";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments/appointments.service";

async function main() {
  console.log("\n===== REQUIRED QUERY TESTS =====");

  // --------------------------------------------------
  // SEARCH PATIENTS
  // --------------------------------------------------

  console.log("\n1. SEARCH PATIENTS:");
  const patients = await searchPatients("rahul");
  console.log(patients);

  // --------------------------------------------------
  // LIST DOCTORS BY SPECIALTY
  // --------------------------------------------------

  console.log("\n2. DOCTORS BY SPECIALTY:");
  const doctors = await listDoctorsBySpecialty("cardiology");
  console.log(doctors);

  // --------------------------------------------------
  // FIND EXISTING PATIENT AND DOCTOR
  // --------------------------------------------------

  const patient = await prisma.patient.findUnique({
    where: {
      email: "rahul@example.com",
    },
  });

  const doctor = await prisma.doctor.findUnique({
    where: {
      email: "arun@hospital.com",
    },
  });

  if (!patient || !doctor) {
    throw new Error("Seed patient or doctor was not found.");
  }

  // --------------------------------------------------
  // BOOK APPOINTMENT
  // --------------------------------------------------

  console.log("\n3. BOOK APPOINTMENT:");

  const appointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate: new Date("2026-09-15T10:00:00"),
    status: "scheduled",
    notes: "New appointment",
  });

  console.log(appointment);

  // --------------------------------------------------
  // GET FULL APPOINTMENT
  // --------------------------------------------------

  console.log("\n4. GET FULL APPOINTMENT:");

  const fullAppointment = await getAppointmentFull(
    appointment.id
  );

  console.log(fullAppointment);

  // --------------------------------------------------
  // DOCTOR UPCOMING APPOINTMENTS
  // --------------------------------------------------

  console.log("\n5. DOCTOR UPCOMING APPOINTMENTS:");

  const upcomingAppointments =
    await getDoctorUpcomingAppointments(doctor.id);

  console.log(upcomingAppointments);

  // --------------------------------------------------
  // SET APPOINTMENT STATUS
  // --------------------------------------------------

  console.log("\n6. SET APPOINTMENT STATUS:");

  const updatedAppointment = await setAppointmentStatus(
    appointment.id,
    "completed"
  );

  console.log(updatedAppointment);

  // --------------------------------------------------
  // CANCEL ALL PATIENT APPOINTMENTS
  // --------------------------------------------------

  console.log("\n7. CANCEL ALL PATIENT APPOINTMENTS:");

  const cancelled =
    await cancelAllPatientAppointments(patient.id);

  console.log(cancelled);

  // --------------------------------------------------
  // DELETE APPOINTMENT
  // --------------------------------------------------

  console.log("\n8. DELETE APPOINTMENT:");

  const deleted = await deleteAppointment(
    appointment.id
  );

  console.log(deleted);

  // --------------------------------------------------
  // VERIFY DELETE
  // --------------------------------------------------

  console.log("\n9. VERIFY DELETE:");

  const afterDelete = await getAppointmentFull(
    appointment.id
  );

  console.log(afterDelete);
}

main()
  .catch((error) => {
    console.error("\nTest failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });