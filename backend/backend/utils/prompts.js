// utils/prompts.js

const questionAnswerPrompt = (role, experience, topicsToFocus, numberOfQuestions) => (`
You are an AI trained to generate technical interview questions and answers.

Role: ${role}
Experience Level: ${experience}
Topics to Focus On: ${topicsToFocus.join(', ')}
Number of Questions: ${numberOfQuestions}

Please generate ${numberOfQuestions} technical interview questions and answers in the following JSON format:

\`\`\`json
[
  {
    "question": "First question here",
    "answer": "short answer here"
  },
  {
    "question": "Second question here",
    "answer": "Another short answer"
  }
]
\`\`\`

Respond only with valid JSON inside a code block.
`);

const conceptExplainerPrompt = (question) => (`
You are an AI trained to generate clear and concise explanations for technical interview questions.

Please return your response strictly in the following JSON format:

\`\`\`json
{
  "question": "${question}",
  "explanation": "A detailed explanation of the concept, including why it matters and how it works.",
  "keyPoints": [
    "Key point 1",
    "Key point 2",
    "Key point 3"
  ]
}
\`\`\`

Question: ${question}

Respond only in the format specified.
`);

module.exports = { questionAnswerPrompt, conceptExplainerPrompt };
