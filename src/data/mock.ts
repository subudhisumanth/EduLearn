import { User, Course, Enrollment } from '../types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@eduflow.com', role: 'ADMIN', avatar: 'https://i.pravatar.cc/150?u=1' },
  { id: '2', name: 'Dr. Jane Smith', email: 'jane@eduflow.com', role: 'INSTRUCTOR', avatar: 'https://i.pravatar.cc/150?u=2' },
  { id: '3', name: 'John Doe', email: 'john@student.com', role: 'STUDENT', avatar: 'https://i.pravatar.cc/150?u=3' },
  { id: '4', name: 'Alice Creator', email: 'alice@content.com', role: 'CONTENT_CREATOR', avatar: 'https://i.pravatar.cc/150?u=4' },
];

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Advanced React Patterns',
    description: 'Master advanced React concepts like HOCs, Render Props, and Custom Hooks.',
    instructorId: '2',
    instructorName: 'Dr. Jane Smith',
    thumbnail: 'https://picsum.photos/seed/react/800/450',
    category: 'Development',
    level: 'Advanced',
    duration: '12h 30m',
    enrolledCount: 1250,
    rating: 4.8,
    price: 89.99,
    status: 'Published',
    modules: [
      {
        id: 'm1',
        title: 'Introduction to Patterns',
        lessons: [
          { id: 'l1', title: 'Why Patterns Matter', type: 'Video', duration: '10:00' },
          { id: 'l2', title: 'Course Overview', type: 'PDF' },
        ],
      },
    ],
  },
  {
    id: 'c2',
    title: 'Modern UI/UX Design',
    description: 'Learn the principles of modern design and how to use Figma effectively.',
    instructorId: '2',
    instructorName: 'Dr. Jane Smith',
    thumbnail: 'https://picsum.photos/seed/design/800/450',
    category: 'Design',
    level: 'Beginner',
    duration: '8h 15m',
    enrolledCount: 850,
    rating: 4.6,
    price: 49.99,
    status: 'Published',
    modules: [],
  },
  {
    id: 'c3',
    title: 'Fullstack Web Development',
    description: 'Build complete web applications from scratch using Node.js and React.',
    instructorId: '2',
    instructorName: 'Dr. Jane Smith',
    thumbnail: 'https://picsum.photos/seed/fullstack/800/450',
    category: 'Development',
    level: 'Intermediate',
    duration: '24h 00m',
    enrolledCount: 3200,
    rating: 4.9,
    price: 129.99,
    status: 'Published',
    modules: [],
  },
];

export const MOCK_ENROLLMENTS: Enrollment[] = [
  { id: 'e1', userId: '3', courseId: 'c1', progress: 65, enrolledAt: '2023-10-01', lastAccessed: '2023-11-15' },
  { id: 'e2', userId: '3', courseId: 'c2', progress: 20, enrolledAt: '2023-11-05', lastAccessed: '2023-11-10' },
];
