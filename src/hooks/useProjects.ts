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
  status: 'active' | 'complete' | 'hold';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  team: string[];
  progress: number;
  tasks: Task[];
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'E-Commerce Platform Development',
    description: 'Building a modern e-commerce platform with advanced features and seamless user experience',
    status: 'active',
    priority: 'high',
    dueDate: '2025-12-15',
    team: ['Rajesh Kumar - Technical Project Manager', 'Priya Sharma - Senior Full Stack Developer', 'Amit Patel - Solutions Architect'],
    progress: 65,
    tasks: [
      {
        id: 't1',
        title: 'Define System Architecture',
        description: 'Create detailed system architecture documentation and diagrams',
        status: 'done',
        priority: 'high',
        assignee: 'Amit Patel',
        dueDate: '2025-11-15',
        tags: ['planning', 'architecture'],
      },
      {
        id: 't2',
        title: 'Implement Core Features',
        description: 'Develop main system components and core functionality',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Priya Sharma',
        dueDate: '2025-11-20',
        tags: ['development', 'core'],
      },
      {
        id: 't3',
        title: 'Review Technical Documentation',
        description: 'Review and update all technical specifications',
        status: 'review',
        priority: 'medium',
        assignee: 'Rajesh Kumar',
        dueDate: '2025-11-18',
        tags: ['documentation', 'review'],
      },
      {
        id: 't4',
        title: 'Setup CI/CD Pipeline',
        description: 'Configure automated deployment and testing pipeline',
        status: 'todo',
        priority: 'low',
        assignee: 'Priya Sharma',
        dueDate: '2025-11-25',
        tags: ['devops', 'automation'],
      },
    ],
  },
  {
    id: '2',
    name: 'FinTech Mobile App',
    description: 'Developing a secure mobile banking and investment application',
    status: 'active',
    priority: 'high',
    dueDate: '2025-11-30',
    team: ['Arjun Malhotra - Mobile Tech Lead', 'Deepak Verma - Security Specialist', 'Neha Reddy - Database Expert'],
    progress: 42,
    tasks: [
      {
        id: 't5',
        title: 'Security Assessment',
        description: 'Perform comprehensive security audit and penetration testing',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Deepak Verma',
        dueDate: '2025-11-12',
        tags: ['security', 'audit'],
      },
      {
        id: 't6',
        title: 'Database Optimization',
        description: 'Optimize database queries and improve performance',
        status: 'done',
        priority: 'medium',
        assignee: 'Neha Reddy',
        dueDate: '2025-11-08',
        tags: ['database', 'performance'],
      },
      {
        id: 't7',
        title: 'Integration Testing',
        description: 'Develop and execute comprehensive integration test suite',
        status: 'todo',
        priority: 'medium',
        assignee: 'Arjun Malhotra',
        dueDate: '2025-11-22',
        tags: ['testing', 'quality'],
      },
    ],
  },
  {
    id: '3',
    name: 'Healthcare Analytics Platform',
    description: 'Building an advanced healthcare data analytics and reporting system',
    status: 'complete',
    priority: 'medium',
    dueDate: '2025-10-20',
    team: ['Vikram Mehta - Data Architecture Lead', 'Ananya Gupta - AI/ML Specialist'],
    progress: 100,
    tasks: [
      {
        id: 't8',
        title: 'System Architecture Review',
        description: 'Complete review and documentation of system architecture',
        status: 'done',
        priority: 'high',
        assignee: 'Vikram Mehta',
        dueDate: '2025-10-15',
        tags: ['architecture', 'documentation'],
      },
      {
        id: 't9',
        title: 'Data Pipeline Implementation',
        description: 'Implement and test data processing pipeline',
        status: 'done',
        priority: 'medium',
        assignee: 'Ananya Gupta',
        dueDate: '2025-10-18',
        tags: ['data', 'pipeline'],
      },
    ],
  },
  {
    id: '4',
    name: 'Cloud Infrastructure Modernization',
    description: 'Modernizing enterprise infrastructure with cloud-native solutions',
    status: 'active',
    priority: 'high',
    dueDate: '2025-11-10',
    team: ['Karthik Iyer - Cloud Infrastructure Lead', 'Sanjana Desai - DevOps Architect'],
    progress: 78,
    tasks: [
      {
        id: 't10',
        title: 'Cloud Infrastructure Setup',
        description: 'Set up and configure cloud infrastructure components',
        status: 'done',
        priority: 'high',
        assignee: 'Karthik Iyer',
        dueDate: '2025-11-05',
        tags: ['cloud', 'infrastructure'],
      },
      {
        id: 't11',
        title: 'Microservices Migration',
        description: 'Migrate services to microservices architecture',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Sanjana Desai',
        dueDate: '2025-11-08',
        tags: ['architecture', 'migration'],
      },
      {
        id: 't12',
        title: 'Performance Testing',
        description: 'Conduct system-wide performance testing',
        status: 'todo',
        priority: 'medium',
        assignee: 'Karthik Iyer',
        dueDate: '2025-11-10',
        tags: ['testing', 'performance'],
      },
    ],
  },
  {
    id: '5',
    name: 'Cybersecurity Enhancement',
    description: 'Implementation of advanced security measures and compliance framework',
    status: 'hold',
    priority: 'medium',
    dueDate: '2025-12-01',
    team: ['Rahul Khanna - Security Head', 'Meera Shah - Compliance Manager'],
    progress: 25,
    tasks: [
      {
        id: 't13',
        title: 'Security Protocol Review',
        description: 'Review and update security protocols and procedures',
        status: 'todo',
        priority: 'high',
        assignee: 'Rahul Khanna',
        dueDate: '2025-11-28',
        tags: ['security', 'compliance'],
      },
      {
        id: 't14',
        title: 'Compliance Documentation',
        description: 'Prepare compliance documentation and reports',
        status: 'in-progress',
        priority: 'high',
        assignee: 'Meera Shah',
        dueDate: '2025-11-25',
        tags: ['compliance', 'documentation'],
      },
    ],
  },
  {
    id: '6',
    name: 'Knowledge Management System',
    description: 'Building a comprehensive technical documentation and knowledge sharing platform',
    status: 'active',
    priority: 'low',
    dueDate: '2025-12-20',
    team: ['Arun Joshi - Documentation Lead', 'Ishita Banerjee - Technical Content Specialist'],
    progress: 33,
    tasks: [
      {
        id: 't15',
        title: 'API Documentation Update',
        description: 'Update API documentation with new features',
        status: 'in-progress',
        priority: 'medium',
        assignee: 'Arun Joshi',
        dueDate: '2025-12-10',
        tags: ['documentation', 'api'],
      },
      {
        id: 't16',
        title: 'User Guide Development',
        description: 'Create comprehensive user guide and tutorials',
        status: 'todo',
        priority: 'low',
        assignee: 'Ishita Banerjee',
        dueDate: '2025-12-15',
        tags: ['documentation', 'user-guide'],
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

    // Define status order: active first, hold second, complete last
    const statusOrder = { active: 1, hold: 2, complete: 3 };
    
    // Sort by status first, then by date for active projects
    filtered.sort((a, b) => {
      // First sort by status order
      const statusDiff = statusOrder[a.status] - statusOrder[b.status];
      if (statusDiff !== 0) return statusDiff;
      
      // If both are active, sort by date
      if (a.status === 'active' && b.status === 'active') {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      
      return 0;
    });

    return filtered;
  };

  return {
    projects,
    getProjectById,
    filterProjects,
  };
}
