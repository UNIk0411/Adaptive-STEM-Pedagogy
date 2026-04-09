# Adaptive STEM Pedagogy Framework: ISEC 2025

This project is a React (Next.js) implementation of the research paper "Adaptive STEM Pedagogy: Utilizing Generative AI and Metacognitive Strategies for Generation Z and Alpha Learners". 

The platform demonstrates how to integrate Generative AI tools into STEM education while actively requiring students to use critical thinking and ethical reasoning.

## What Was Developed

### 1. Interactive Learning Module
A simulation of GenAI solving STEM problems where the system doesn't just stop at giving the answer.
- **Process**: Problem Input -> AI Solution -> Metacognitive Task.
- **Metacognitive Tasks**: Students are required to explain why the AI's math or code is correct, identify missing context or edge cases, and synthesize their own conceptual understanding.
- **Automated Feedback**: Simulates grading the students on "Concept Clarity," "Critical Thinking," and "Error Detection."

### 2. Reflection Engine
- Allows learners to record their cognitive processes across study sessions.
- Prompts them uniquely on what they learned conceptually vs. where the AI might have failed.
- Saves reflections permanently to the local browser context via `localStorage`.

### 3. Ethical AI Checker
- Whenever the AI replies, the framework intercepts the output to append real-time AI Literacy Warnings.
- Students are visually reminded of issues like "hallucination," "bias," and "insufficient rigor," forcing second-level thinking over the initial output.

### 4. Interactive Framework Visualizer
- A dynamic block diagram illustrating the Learner -> AI -> Metacognition -> Skills pipeline built with Framer Motion. 
- Serves as the interactive blueprint mapping directly to the proposed architecture.

### 5. Empirical Results Dashboard
- Leverages `Recharts` to vividly illustrate the findings comparing Traditional vs Proposed pedagogy.
- Shows marked improvements across all tested vectors (Problem Solving: 55% -> 82%, Ethical AI Awareness: 30% -> 76%, etc.).

### 6. Beautiful Glassmorphic UI 
- The entire system was stylized with a modern, dark-space Next.js aesthetic suitable for a high-tech academic demonstration.
- Responsive, accessible, and clean.

## Verification
- Code successfully builds via `npm run build` with zero TypeScript errors.
- Visuals are responsive via Tailwind grid structures.
- Local storage and mock AI latency operate smoothly.

## Setup Instructions

To run the platform locally on your machine:
```bash
# Navigate to the project directory
cd f:/gen-ai-project

# Install dependencies 
npm install

# Run the development server
npm run dev
```

Visit `http://localhost:3000` to view the platform.
