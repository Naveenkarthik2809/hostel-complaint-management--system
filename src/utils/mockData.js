// Mock Users
export const mockUsers = [
  { id: 1, email: 'student@hostel.com', password: 'student123', role: 'student', name: 'John Doe', room: 'A-101' },
  { id: 2, email: 'warden@hostel.com', password: 'warden123', role: 'warden', name: 'Sarah Wilson' },
  { id: 3, email: 'staff@hostel.com', password: 'staff123', role: 'maintenance', name: 'Mike Johnson' },
  { id: 4, email: 'admin@hostel.com', password: 'admin123', role: 'admin', name: 'Admin User' }
];

// Mock Maintenance Staff
export const mockStaff = [
  { id: 1, name: 'Mike Johnson', specialization: 'Electrical' },
  { id: 2, name: 'David Brown', specialization: 'Plumbing' },
  { id: 3, name: 'Robert Lee', specialization: 'Carpentry' },
  { id: 4, name: 'James Wilson', specialization: 'Cleaning' }
];

// Mock Complaints
export const mockComplaints = [
  {
    id: 'CMP001',
    studentId: 1,
    studentName: 'John Doe',
    room: 'A-101',
    category: 'Electrical',
    description: 'Light not working in room',
    status: 'Pending',
    assignedStaff: null,
    createdAt: '2024-01-15T10:30:00',
    image: null,
    remarks: ''
  },
  {
    id: 'CMP002',
    studentId: 1,
    studentName: 'John Doe',
    room: 'A-101',
    category: 'Water',
    description: 'Tap leaking in bathroom',
    status: 'In Progress',
    assignedStaff: 'David Brown',
    createdAt: '2024-01-14T14:20:00',
    image: null,
    remarks: 'Staff assigned, work in progress'
  },
  {
    id: 'CMP003',
    studentId: 1,
    studentName: 'John Doe',
    room: 'A-101',
    category: 'Internet',
    description: 'WiFi not connecting',
    status: 'Completed',
    assignedStaff: 'Mike Johnson',
    createdAt: '2024-01-10T09:15:00',
    completedAt: '2024-01-11T16:30:00',
    image: null,
    remarks: 'Router reset and reconfigured'
  }
];

// Generate random complaint ID
export const generateComplaintId = () => {
  const prefix = 'CMP';
  const number = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}${number}`;
};

// Categories
export const categories = ['Water', 'Electrical', 'Internet', 'Cleaning', 'Furniture'];

// Status options
export const statusOptions = ['Pending', 'In Progress', 'Completed'];
