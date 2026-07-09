# Interview Trainer Agent

Interview Trainer Agent is a full-stack web application that helps users prepare for interviews by extracting resume content and generating personalized interview question sets from that information. It combines resume parsing, OCR support for scanned files, and AI-driven interview generation into one smooth workflow.[web:554][web:559]

## Features

- Upload resumes in PDF, JPG, JPEG, and PNG formats.
- Extract text from text-based PDF resumes.
- Handle scanned PDFs and image resumes using OCR.
- Review and edit extracted resume text before generating questions.
- Generate interview sets tailored to the user’s profile and target role.
- Separate frontend and backend deployment for production-ready usage.

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, Axios, Framer Motion |
| Backend | Node.js, Express, Multer, Axios |
| Resume Parsing | `pdf-parse-debugging-disabled`, Poppler utilities |
| OCR | Tesseract.js |
| Deployment | Render |

Vite uses `vite build` for production builds and outputs files to the `dist` directory by default.[web:512][web:532] Poppler provides command-line PDF utilities, and tools like `pdftoppm` are commonly used to convert PDF pages into images for OCR workflows.[web:559][web:556]

## Project Structure

```text
interview_trainer-agent/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Workflow

1. Upload a resume file.
2. Extract text from the uploaded file.
3. If the PDF is scanned or image-based, convert it into an image and run OCR.
4. Review or edit the extracted content.
5. Generate a personalized interview set based on resume content and user inputs.

## Installation

### Prerequisites

- Node.js
- npm
- Poppler utilities installed for scanned PDF support
- Tesseract OCR for image and scanned PDF extraction

### Clone the repository

```bash
git clone https://github.com/Aachman-01/interview_trainer-agent.git
cd interview_trainer-agent
```

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Create a `.env` file inside the `backend/` folder and add the required environment variables.

Example:

```env
PORT=5000
POPPLER_PATH=
```

`POPPLER_PATH` is useful during local Windows development when `pdftoppm` is not available in the system PATH.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

For Vite, client-side environment variables must start with `VITE_` and are accessed through `import.meta.env`.[web:539][web:536]

Example:

```env
VITE_API_URL=https://interview-trainer-agent-zf9m.onrender.com
```

## Deployment

### Backend on Render

The backend can be deployed as a Docker-based web service. For scanned PDF processing and OCR, Poppler and Tesseract should be installed in the container.[web:559]

Example Docker setup:

```dockerfile
FROM node:18-slim

RUN apt-get update \
  && apt-get install -y --no-install-recommends poppler-utils tesseract-ocr \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "src/server.js"]
```

### Frontend on Render

For a Vite frontend deployed as a static site on Render, the common configuration is:[web:512][web:532]

- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Health check endpoint |
| POST | `/api/parse/pdf` | Extract text from uploaded PDF resumes |
| POST | `/api/parse/image` | Extract text from uploaded image resumes |
| POST | `/api/interview/generate` | Generate interview content from resume and user details |

## Key Learning Outcomes

This project helped strengthen skills in:

- Full-stack web development
- API integration
- File upload handling
- PDF parsing and OCR workflows
- Cross-platform debugging between Windows and Linux
- Deployment with Render

## Challenges Solved

- Parsing both text-based and scanned resumes
- Handling OCR for image resumes and scanned PDFs
- Replacing unsupported PDF tooling with Linux-friendly Poppler utilities
- Managing separate frontend and backend deployment workflows

## Future Improvements

- Multi-page scanned PDF OCR support
- Better structured resume field extraction
- Interview feedback and scoring system
- Authentication and saved interview history
- Improved UI for editing extracted text

## Acknowledgements

This project reflects practical work in AI-assisted interview preparation and full-stack development. It also involved hands-on problem solving in deployment, OCR integration, and PDF processing.

## License

This project is for educational and portfolio purposes unless otherwise specified.
