# AI Resume Analyzer & LLM-Powered Resume Chatbot

An AI-powered resume analysis and chatbot system that helps users understand, improve, and interact with their resumes using Large Language Models (LLMs), Retrieval Augmented Generation (RAG), embeddings, and semantic search.

## Overview

This project allows users to:

- Upload resumes (PDF/DOCX)
- Extract and analyze resume content
- Generate AI-based resume insights
- Identify skills, strengths, and improvement areas
- Compare resumes with job descriptions
- Ask questions about their resume using an AI chatbot

The system uses multiple LLM providers:

- Google Gemini API
- Groq API
- Ollama (Local LLM)

---

# System Architecture

```
                     User
                       |
                       |
              Resume Upload (PDF/DOCX)
                       |
                       |
              Document Processing
                       |
          -----------------------------
          |                           |
    Text Extraction              File Metadata
          |
          |
     Text Cleaning
          |
          |
      Text Chunking
          |
          |
 Sentence Transformer Embeddings
          |
          |
 Vector Database (FAISS/ChromaDB)
          |
          |
          RAG Retrieval Pipeline
          |
          |
          LLM Layer
 (Gemini / Groq / Ollama)
          |
          |
 AI Resume Chatbot Response
```

---

# Tech Stack

## Frontend

- JavaScript
- React.js / Next.js
- Tailwind CSS
- Shadcn UI

## Backend

- Node.js
- Express.js

## AI Technologies

- Large Language Models (LLM)
- Retrieval Augmented Generation (RAG)
- Sentence Transformers
- Vector Embeddings
- Semantic Search

## LLM Providers

### Google Gemini API

Used for:

- Resume analysis
- AI recommendations
- Chat responses


### Groq API

Used for:

- Fast LLM inference
- Real-time chatbot responses


### Ollama

Used for:

- Running local AI models
- Privacy-focused processing

Supported models:

- Llama
- Mistral
- Gemma

---

# Project Workflow

## 1. Resume Upload

Users upload:

- PDF
- DOCX
- TXT


Example:

```
Resume.pdf
```

---

## 2. Resume Text Extraction

The system extracts readable text from uploaded documents.

Example:

Input:

```
John Doe Resume.pdf
```

Output:

```
Skills:
React
JavaScript
Node.js

Experience:
Frontend Developer - 2 Years
```

---

# 3. Text Processing

The extracted resume content is:

- Cleaned
- Normalized
- Split into smaller chunks


Example:

```
Chunk 1:
Personal Information

Chunk 2:
Education

Chunk 3:
Skills

Chunk 4:
Projects

Chunk 5:
Experience
```

---

# 4. Generate Embeddings

Resume chunks are converted into vector representations using Sentence Transformer models.

Example Models:

```
all-MiniLM-L6-v2
BAAI/bge-small-en
```

Flow:

```
Resume Text

      ↓

Sentence Transformer

      ↓

Vector Embeddings
```

---

# 5. Vector Database Storage

Generated embeddings are stored for semantic search.

Supported databases:

- FAISS
- ChromaDB
- Pinecone
- Qdrant

Stored data:

```
Resume Chunk

+

Embedding Vector

+

Metadata
```

---

# 6. RAG Pipeline

Retrieval Augmented Generation allows the AI to answer questions based on the user's resume.

Flow:

```
User Question

      ↓

Convert Question Into Embedding

      ↓

Search Vector Database

      ↓

Retrieve Relevant Resume Information

      ↓

Send Context To LLM

      ↓

Generate Response
```

---

# AI Resume Analysis

The system analyzes:

- Resume quality
- Technical skills
- Experience
- Missing skills
- ATS compatibility
- Improvement suggestions


Example Prompt:

```
Analyze this resume.

Provide:

1. Resume score
2. Strengths
3. Weak areas
4. Missing skills
5. Career improvement suggestions
```

Example Output:

```json
{
  "score": 85,
  "strengths": [
    "React",
    "JavaScript",
    "Projects"
  ],
  "weaknesses": [
    "Testing knowledge"
  ],
  "recommendations": [
    "Learn Docker and CI/CD"
  ]
}
```

---

# Resume Chatbot

Users can ask questions related to their resume.

Examples:

```
What projects are mentioned in my resume?
```

```
Am I suitable for a frontend developer role?
```

```
What skills should I improve?
```

The chatbot retrieves relevant resume information using RAG and generates accurate responses using LLMs.

---

# Additional Features

## Resume vs Job Description Matching

Compare:

```
Resume

+

Job Description
```

Generate:

```
Match Score: 85%

Missing Skills:
- Docker
- Testing
- Cloud Deployment
```

---

## AI Resume Improvement

Example:

Before:

```
Created a website
```

After:

```
Developed a responsive React application with optimized UI performance.
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/your-username/resume-ai-analyzer.git

cd resume-ai-analyzer
```

---

## Install Dependencies

Frontend:

```bash
npm install
```

Backend:

```bash
cd server

npm install
```

---

# Environment Variables

Create `.env` file:

```
GOOGLE_API_KEY=
GROQ_API_KEY=

OLLAMA_URL=

DATABASE_URL=
```

---

# Running the Application

Frontend:

```bash
npm run dev
```

Backend:

```bash
npm run server
```

---

# Future Improvements

- Voice-based resume assistant
- AI interview preparation
- Resume template generator
- LinkedIn profile analyzer
- Automated cover letter generation
- Multi-language resume support

---

# Final Architecture Stack

```
Frontend:
React.js / Next.js
JavaScript
Tailwind CSS


Backend:
Node.js
Express.js


AI:
LLM
RAG
Embeddings
Sentence Transformers


Models:
Google Gemini
Groq
Ollama


Vector Database:
FAISS / ChromaDB


Deployment:
Vercel + Cloud Server
```