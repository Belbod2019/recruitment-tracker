const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Recruitment & Job Application Tracking System API',
      version: '1.0.0',
      description:
        'A RESTful API for managing job postings and applications built with Node.js, Express and MongoDB',
      contact: {
        name: 'TS Academy Group 14',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development Server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            fullName: { type: 'string' },
            email: { type: 'string' },
            role: {
              type: 'string',
              enum: ['admin', 'recruiter', 'applicant'],
            },
            phone: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Job: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            company: { type: 'string' },
            location: { type: 'string' },
            jobType: {
              type: 'string',
              enum: ['full-time', 'part-time', 'contract', 'internship', 'remote'],
            },
            experienceLevel: {
              type: 'string',
              enum: ['entry', 'mid', 'senior', 'manager'],
            },
            salary: {
              type: 'object',
              properties: {
                min: { type: 'number' },
                max: { type: 'number' },
                currency: { type: 'string' },
              },
            },
            skills: {
              type: 'array',
              items: { type: 'string' },
            },
            deadline: { type: 'string', format: 'date' },
            status: {
              type: 'string',
              enum: ['open', 'closed', 'draft'],
            },
            postedBy: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Application: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            job: { type: 'string' },
            applicant: { type: 'string' },
            coverLetter: { type: 'string' },
            resumeUrl: { type: 'string' },
            status: {
              type: 'string',
              enum: [
                'pending',
                'reviewing',
                'shortlisted',
                'interview',
                'offered',
                'rejected',
                'withdrawn',
              ],
            },
            notes: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' },
          },
        },
      },
    },
    paths: {
      '/api/auth/register': {
        post: {
          tags: ['Authentication'],
          summary: 'Register a new user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['fullName', 'email', 'password'],
                  properties: {
                    fullName: { type: 'string', example: 'John Doe' },
                    email: { type: 'string', example: 'john@example.com' },
                    password: { type: 'string', example: '123456' },
                    role: {
                      type: 'string',
                      enum: ['admin', 'recruiter', 'applicant'],
                      example: 'applicant',
                    },
                    phone: { type: 'string', example: '08012345678' },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: 'User registered successfully' },
            400: { description: 'User already exists' },
          },
        },
      },
      '/api/auth/login': {
        post: {
          tags: ['Authentication'],
          summary: 'Login user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['email', 'password'],
                  properties: {
                    email: { type: 'string', example: 'john@example.com' },
                    password: { type: 'string', example: '123456' },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: 'Login successful' },
            401: { description: 'Invalid credentials' },
          },
        },
      },
      '/api/jobs': {
        get: {
          tags: ['Jobs'],
          summary: 'Get all open jobs',
          parameters: [
            {
              in: 'query',
              name: 'jobType',
              schema: { type: 'string' },
              description: 'Filter by job type',
            },
            {
              in: 'query',
              name: 'location',
              schema: { type: 'string' },
              description: 'Filter by location',
            },
            {
              in: 'query',
              name: 'experienceLevel',
              schema: { type: 'string' },
              description: 'Filter by experience level',
            },
          ],
          responses: {
            200: { description: 'List of jobs' },
          },
        },
        post: {
          tags: ['Jobs'],
          summary: 'Create a new job',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: [
                    'title',
                    'description',
                    'company',
                    'location',
                    'jobType',
                    'experienceLevel',
                    'deadline',
                  ],
                  properties: {
                    title: { type: 'string', example: 'Backend Developer' },
                    description: { type: 'string', example: 'We are looking for...' },
                    company: { type: 'string', example: 'Tech Solutions Ltd' },
                    location: { type: 'string', example: 'Lagos, Nigeria' },
                    jobType: { type: 'string', example: 'full-time' },
                    experienceLevel: { type: 'string', example: 'mid' },
                    salary: {
                      type: 'object',
                      properties: {
                        min: { type: 'number', example: 200000 },
                        max: { type: 'number', example: 400000 },
                        currency: { type: 'string', example: 'NGN' },
                      },
                    },
                    skills: {
                      type: 'array',
                      items: { type: 'string' },
                      example: ['Node.js', 'MongoDB'],
                    },
                    deadline: { type: 'string', example: '2026-06-30' },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: 'Job created successfully' },
            401: { description: 'Not authorized' },
            403: { description: 'Access denied' },
          },
        },
      },
      '/api/jobs/{id}': {
        get: {
          tags: ['Jobs'],
          summary: 'Get a single job by ID',
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string' },
              description: 'Job ID',
            },
          ],
          responses: {
            200: { description: 'Job details' },
            404: { description: 'Job not found' },
          },
        },
        put: {
          tags: ['Jobs'],
          summary: 'Update a job',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string' },
            },
          ],
          requestBody: {
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    title: { type: 'string' },
                    status: { type: 'string', enum: ['open', 'closed', 'draft'] },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: 'Job updated successfully' },
            404: { description: 'Job not found' },
          },
        },
        delete: {
          tags: ['Jobs'],
          summary: 'Delete a job',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: { description: 'Job deleted successfully' },
            404: { description: 'Job not found' },
          },
        },
      },
      '/api/applications': {
        post: {
          tags: ['Applications'],
          summary: 'Apply for a job',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['jobId', 'coverLetter', 'resumeUrl'],
                  properties: {
                    jobId: { type: 'string', example: '64abc123...' },
                    coverLetter: { type: 'string', example: 'I am excited to apply...' },
                    resumeUrl: { type: 'string', example: 'https://drive.google.com/resume.pdf' },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: 'Application submitted successfully' },
            400: { description: 'Already applied or job closed' },
          },
        },
        get: {
          tags: ['Applications'],
          summary: 'Get all applications (Admin/Recruiter)',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'query',
              name: 'jobId',
              schema: { type: 'string' },
              description: 'Filter by job ID',
            },
            {
              in: 'query',
              name: 'status',
              schema: { type: 'string' },
              description: 'Filter by status',
            },
          ],
          responses: {
            200: { description: 'List of applications' },
          },
        },
      },
      '/api/applications/my': {
        get: {
          tags: ['Applications'],
          summary: 'Get my applications (Applicant)',
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: 'List of my applications' },
          },
        },
      },
      '/api/applications/{id}/status': {
        put: {
          tags: ['Applications'],
          summary: 'Update application status (Admin/Recruiter)',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string' },
            },
          ],
          requestBody: {
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: {
                      type: 'string',
                      enum: [
                        'pending',
                        'reviewing',
                        'shortlisted',
                        'interview',
                        'offered',
                        'rejected',
                        'withdrawn',
                      ],
                    },
                    notes: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: 'Status updated successfully' },
          },
        },
      },
      '/api/applications/{id}/withdraw': {
        put: {
          tags: ['Applications'],
          summary: 'Withdraw an application (Applicant)',
          security: [{ bearerAuth: [] }],
          parameters: [
            {
              in: 'path',
              name: 'id',
              required: true,
              schema: { type: 'string' },
            },
          ],
          responses: {
            200: { description: 'Application withdrawn successfully' },
            400: { description: 'Cannot withdraw application' },
          },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;