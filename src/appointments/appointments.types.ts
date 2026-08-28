export interface CreateAppointmentInput {
  patientId: number;
  doctorId: number;
  appointmentDate: Date;
  status?: string;
  notes?: string;
}

export interface UpdateAppointmentInput {
  patientId?: number;
  doctorId?: number;
  appointmentDate?: Date;
  status?: string;
  notes?: string;
}