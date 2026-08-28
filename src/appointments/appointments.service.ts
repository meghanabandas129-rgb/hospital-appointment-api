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