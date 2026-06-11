// Types for the Kindergarten Management System

export interface Parent {
  id: string
  fullName: string
  email: string
  phone: string
  address: string
  createdAt: string
  updatedAt: string
}

export interface Child {
  id: string
  name: string
  birthDate: string
  age: number
  gender: 'male' | 'female'
  medicalNotes?: string
  parentId: string
  createdAt: string
  updatedAt: string
}

export interface Application {
  id: string
  parentId: string
  childId: string
  status: 'pending' | 'accepted' | 'rejected'
  submittedAt: string
  reviewedAt?: string
  adminNotes?: string
  createdAt: string
  updatedAt: string
}

export interface Activity {
  id: string
  name: string
  description: string
  ageGroup: '3-4' | '4-5' | '5-6'
  createdAt: string
  updatedAt: string
}

export interface EducationalProgram {
  id: string
  name: string
  description: string
  objectives: string[]
  skills: string[]
  ageGroup: '3-4' | '4-5' | '5-6'
  createdAt: string
  updatedAt: string
}

export interface AdmissionCondition {
  id: string
  title: string
  description: string
  createdAt: string
  updatedAt: string
}

export interface ParentFeedback {
  id: string
  parentId: string
  rating: number
  comment: string
  createdAt: string
  updatedAt: string
}

export interface CameraAccess {
  id: string
  parentId: string
  childId: string
  cameraUrl: string
  accessGranted: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthUser {
  id: string
  email: string
  role: 'parent' | 'admin'
  parentId?: string
}

export interface DashboardStats {
  totalApplications: number
  todayRegistrations: number
  acceptedApplications: number
  rejectedApplications: number
}

export interface StatusMessage {
  pending: string
  accepted: string
  rejected: string
}
