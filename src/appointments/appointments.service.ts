import prisma from "../lib/prisma";
import {
  CreateAppointmentInput,
  UpdateAppointmentInput,
} from "./appointments.types";

export async function createAppointment(
  data: CreateAppointmentInput
) {
  return prisma.appointment.create({
    data,
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function getAllAppointments() {
  return prisma.appointment.findMany({
    orderBy: {
      appointmentDate: "desc",
    },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function getAppointmentById(id: number) {
  return prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function getAppointmentFull(id: number) {
  return prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function getDoctorUpcomingAppointments(
  doctorId: number
) {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: {
        gte: new Date(),
      },
    },
    orderBy: {
      appointmentDate: "asc",
    },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function bookAppointment(
  data: CreateAppointmentInput
) {
  return prisma.appointment.create({
    data: {
      ...data,
      status: data.status ?? "scheduled",
    },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function setAppointmentStatus(
  id: number,
  status: string
) {
  return prisma.appointment.update({
    where: { id },
    data: {
      status,
    },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function cancelAllPatientAppointments(
  patientId: number
) {
  return prisma.appointment.updateMany({
    where: {
      patientId,
      status: {
        not: "cancelled",
      },
    },
    data: {
      status: "cancelled",
    },
  });
}

export async function updateAppointment(
  id: number,
  data: UpdateAppointmentInput
) {
  return prisma.appointment.update({
    where: { id },
    data,
    include: {
      patient: true,
      doctor: true,
    },
  });
}

export async function deleteAppointment(id: number) {
  return prisma.appointment.delete({
    where: { id },
  });
}