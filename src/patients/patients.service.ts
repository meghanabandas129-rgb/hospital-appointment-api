import prisma from "../lib/prisma";
import {
  CreatePatientInput,
  UpdatePatientInput,
} from "./patients.types";

export async function createPatient(data: CreatePatientInput) {
  return prisma.patient.create({
    data,
  });
}

export async function getAllPatients() {
  return prisma.patient.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getPatientById(id: number) {
  return prisma.patient.findUnique({
    where: { id },
  });
}

export async function searchPatients(search: string) {
  return prisma.patient.findMany({
    where: {
      OR: [
        {
          name: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          email: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          phone: {
            contains: search,
            mode: "insensitive",
          },
        },
      ],
    },
    orderBy: {
      name: "asc",
    },
  });
}

export async function updatePatient(
  id: number,
  data: UpdatePatientInput
) {
  return prisma.patient.update({
    where: { id },
    data,
  });
}

export async function deletePatient(id: number) {
  return prisma.patient.delete({
    where: { id },
  });
}