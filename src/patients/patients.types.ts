export interface CreatePatientInput {
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
}

export interface UpdatePatientInput {
  name?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: Date;
}