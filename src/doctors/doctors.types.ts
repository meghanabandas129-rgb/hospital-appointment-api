export interface CreateDoctorInput {
  name: string;
  specialty: string;
  email: string;
}

export interface UpdateDoctorInput {
  name?: string;
  specialty?: string;
  email?: string;
}