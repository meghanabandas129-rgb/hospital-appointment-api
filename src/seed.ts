import prisma from "./lib/prisma";

async function main() {
  console.log("🌱 Starting seed...");

  // Create patients
  const patient1 = await prisma.patient.create({
    data: {
      name: "Rahul Kumar",
      email: "rahul@example.com",
      phone: "9876543210",
      dateOfBirth: new Date("1995-05-15"),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: "Priya Sharma",
      email: "priya@example.com",
      phone: "9876543211",
      dateOfBirth: new Date("1998-08-20"),
    },
  });

  // Create doctors
  const doctor1 = await prisma.doctor.create({
    data: {
      name: "Dr. Arun Kumar",
      specialty: "Cardiology",
      email: "arun@hospital.com",
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: "Dr. Meena Rao",
      specialty: "Dermatology",
      email: "meena@hospital.com",
    },
  });

  // Create appointments
  const appointment1 = await prisma.appointment.create({
    data: {
      patientId: patient1.id,
      doctorId: doctor1.id,
      appointmentDate: new Date("2026-09-01T10:00:00"),
      status: "scheduled",
      notes: "Regular cardiac checkup",
    },
  });

  const appointment2 = await prisma.appointment.create({
    data: {
      patientId: patient2.id,
      doctorId: doctor2.id,
      appointmentDate: new Date("2026-09-02T11:30:00"),
      status: "scheduled",
      notes: "Skin consultation",
    },
  });

  console.log("Created patients:", patient1, patient2);
  console.log("Created doctors:", doctor1, doctor2);
  console.log("Created appointments:", appointment1, appointment2);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });