import prisma from "../lib/prisma";
import {
  CreateDoctorInput,
  UpdateDoctorInput,
} from "./doctors.types";

export async function createDoctor(data: CreateDoctorInput) {
  return prisma.doctor.create({
    data,
  });
}

export async function getAllDoctors() {
  return prisma.doctor.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getDoctorById(id: number) {
  return prisma.doctor.findUnique({
    where: { id },
  });
}

export async function listDoctorsBySpecialty(specialty: string) {
  return prisma.doctor.findMany({
    where: {
      specialty: {
        equals: specialty,
        mode: "insensitive",
      },
    },
    orderBy: {
      name: "asc",
    },
  });
}

export async function updateDoctor(
  id: number,
  data: UpdateDoctorInput
) {
  return prisma.doctor.update({
    where: { id },
    data,
  });
}

export async function deleteDoctor(id: number) {
  return prisma.doctor.delete({
    where: { id },
  });
}