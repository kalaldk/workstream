import { useState } from 'react';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  dueDate: string;
  tags: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  team: string[];
  progress: number;
  tasks: Task[];
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Complete overhaul of the company website with modern design patterns and improved UX',
    status: 'active',
    priority: 'high',
    dueDate: '2025-12-15',
    team: ['Arjun Sharma - UI/UX Designer', 'Priya Patel - Frontend Developer', 'Rahul Kumar - Performance Engineer'],
    progress: 65,
    tasks: [
      {
        id: 't1',
        title: 'Create Landing Page Wireframes',
        description: 'Create high-fidelity mockups for the new homepage design',
        status: 'done',
        priority: 'high',
        assignee: 'Arjun Sharma',
        dueDate: '2025-11-15',
        tags: ['design', 'ui'],
      },
      {
        id: 't2',
        title: 'Build Mobile Menu Component',
        description: 'Build mobile-first navigation with hamburger menu',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Priya Patel',
        dueDate: '2025-11-20',
        tags: ['development', 'frontend'],
      },
      {
        id: 't3',
        title: 'Compress Media Files',
        description: 'Compress and optimize all images for web performance',
        status: 'review',
        priority: 'medium',
        assignee: 'Rahul Kumar',
        dueDate: '2025-11-18',
        tags: ['optimization', 'performance'],
      },
      {
        id: 't4',
        title: 'Configure User Tracking',
        description: 'Implement Google Analytics and heat mapping',
        status: 'todo',
        priority: 'low',
        assignee: 'Priya Patel',
        dueDate: '2025-11-25',
        tags: ['analytics'],
      },
    ],
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'Build a cross-platform mobile application for iOS and Android',
    status: 'active',
    priority: 'high',
    dueDate: '2025-11-30',
    team: ['Vikram Singh - Mobile Developer', 'Anjali Desai - Brand Designer', 'Rohit Gupta - Backend Developer'],
    progress: 42,
    tasks: [
      {
        id: 't5',
        title: 'Develop Login System',
        description: 'Implement login, signup, and password reset',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Vikram Singh',
        dueDate: '2025-11-12',
        tags: ['authentication', 'security'],
      },
      {
        id: 't6',
        title: 'Create Brand Identity Assets',
        description: 'Create app branding assets for both platforms',
        status: 'done',
        priority: 'medium',
        assignee: 'Anjali Desai',
        dueDate: '2025-11-08',
        tags: ['design', 'branding'],
      },
      {
        id: 't7',
        title: 'Implement Sync Functionality',
        description: 'Enable app functionality without internet connection',
        status: 'todo',
        priority: 'medium',
        assignee: 'Rohit Gupta',
        dueDate: '2025-11-22',
        tags: ['feature', 'offline'],
      },
    ],
  },
  {
    id: '3',
    name: 'API Integration',
    description: 'Integrate third-party APIs for payment processing and analytics',
    status: 'completed',
    priority: 'medium',
    dueDate: '2025-10-20',
    team: ['Sameer Joshi - Payment Integration Specialist', 'Kavya Reddy - Data Analytics Engineer'],
    progress: 100,
    tasks: [
      {
        id: 't8',
        title: 'Connect Payment Gateway',
        description: 'Set up Stripe API for subscription payments',
        status: 'done',
        priority: 'high',
        assignee: 'Sameer Joshi',
        dueDate: '2025-10-15',
        tags: ['payment', 'api'],
      },
      {
        id: 't9',
        title: 'Integrate Data Analytics',
        description: 'Connect to analytics platform API',
        status: 'done',
        priority: 'medium',
        assignee: 'Kavya Reddy',
        dueDate: '2025-10-18',
        tags: ['analytics', 'api'],
      },
    ],
  },
  {
    id: '4',
    name: 'Database Migration',
    description: 'Migrate legacy database to modern cloud infrastructure',
    status: 'active',
    priority: 'high',
    dueDate: '2025-11-10',
    team: ['Aditya Verma - Database Administrator', 'Sneha Iyer - Database Developer'],
    progress: 78,
    tasks: [
      {
        id: 't10',
        title: 'Export Database Snapshot',
        description: 'Create complete backup of existing database',
        status: 'done',
        priority: 'high',
        assignee: 'Aditya Verma',
        dueDate: '2025-11-05',
        tags: ['backup', 'data'],
      },
      {
        id: 't11',
        title: 'Write Database Transformation Code',
        description: 'Write SQL migration scripts for new structure',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Sneha Iyer',
        dueDate: '2025-11-08',
        tags: ['migration', 'sql'],
      },
      {
        id: 't12',
        title: 'Run Stress Tests',
        description: 'Run load tests on new database setup',
        status: 'todo',
        priority: 'medium',
        assignee: 'Aditya Verma',
        dueDate: '2025-11-10',
        tags: ['testing', 'performance'],
      },
    ],
  },
  {
    id: '5',
    name: 'Security Audit',
    description: 'Comprehensive security review and implementation of best practices',
    status: 'on-hold',
    priority: 'medium',
    dueDate: '2025-12-01',
    team: ['Karan Malhotra - Security Analyst', 'Divya Nair - Security Engineer'],
    progress: 25,
    tasks: [
      {
        id: 't13',
        title: 'Conduct Vulnerability Assessment',
        description: 'Conduct security penetration tests',
        status: 'todo',
        priority: 'high',
        assignee: 'Karan Malhotra',
        dueDate: '2025-11-28',
        tags: ['security', 'testing'],
      },
      {
        id: 't14',
        title: 'Audit Login Mechanisms',
        description: 'Audit current auth implementation',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Divya Nair',
        dueDate: '2025-11-25',
        tags: ['security', 'authentication'],
      },
    ],
  },
  {
    id: '6',
    name: 'Documentation Portal',
    description: 'Create comprehensive documentation portal for developers',
    status: 'active',
    priority: 'low',
    dueDate: '2025-12-20',
    team: ['Rohan Mehta - Technical Writer', 'Shreya Agarwal - Documentation Specialist'],
    progress: 33,
    tasks: [
      {
        id: 't15',
        title: 'Write Endpoint Reference',
        description: 'Document all API endpoints with examples',
        status: 'in-progress',
        priority: 'medium',
        assignee: 'Rohan Mehta',
        dueDate: '2025-12-10',
        tags: ['documentation', 'api'],
      },
      {
        id: 't16',
        title: 'Create Installation Tutorial',
        description: 'Write step-by-step setup instructions',
        status: 'todo',
        priority: 'low',
        assignee: 'Shreya Agarwal',
        dueDate: '2025-12-15',
        tags: ['documentation', 'guides'],
      },
    ],
  },
];

export function useProjects() {
  const [projects] = useState<Project[]>(mockProjects);

  const getProjectById = (id: string): Project | undefined => {
    return projects.find((project) => project.id === id);
  };

  const filterProjects = (searchQuery: string, statusFilter?: Project['status'] | 'all'): Project[] => {
    let filtered = projects;

    if (statusFilter && statusFilter !== 'all') {
      filtered = filtered.filter((project) => project.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.team.some((member) => {
            const memberName = member.split(' - ')[0].toLowerCase();
            return memberName.includes(query) || member.toLowerCase().includes(query);
          })
      );
    }

    return filtered;
  };

  return {
    projects,
    getProjectById,
    filterProjects,
  };
}
