import prisma from "./lib/prisma";

import {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} from "./appointments/appointments.service";

async function main() {
  console.log("\n===== APPOINTMENT CRUD TEST =====");

  // Use the patients and doctors created by the seed
  const patient = await prisma.patient.findFirst({
    where: {
      email: "rahul@example.com",
    },
  });

  const doctor = await prisma.doctor.findFirst({
    where: {
      email: "arun@hospital.com",
    },
  });

  if (!patient || !doctor) {
    throw new Error("Seed patient or doctor not found.");
  }

  // CREATE
  const appointment = await createAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate: new Date("2026-09-10T10:00:00"),
    status: "scheduled",
    notes: "Follow-up appointment",
  });

  console.log("\n1. CREATE APPOINTMENT:");
  console.log(appointment);

  // READ ALL
  const appointments = await getAllAppointments();

  console.log("\n2. READ ALL APPOINTMENTS:");
  console.log(appointments);

  // READ ONE
  const foundAppointment = await getAppointmentById(appointment.id);

  console.log("\n3. READ ONE APPOINTMENT:");
  console.log(foundAppointment);

  // UPDATE
  const updatedAppointment = await updateAppointment(
    appointment.id,
    {
      status: "completed",
      notes: "Follow-up completed",
    }
  );

  console.log("\n4. UPDATE APPOINTMENT:");
  console.log(updatedAppointment);

  // DELETE
  const deletedAppointment = await deleteAppointment(
    appointment.id
  );

  console.log("\n5. DELETE APPOINTMENT:");
  console.log(deletedAppointment);

  // VERIFY DELETE
  const afterDelete = await getAppointmentById(
    appointment.id
  );

  console.log("\n6. VERIFY APPOINTMENT DELETE:");
  console.log(afterDelete);
}

main()
  .catch((error) => {
    console.error("Test failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });