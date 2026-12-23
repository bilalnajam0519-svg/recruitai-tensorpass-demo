
import { useState } from 'react';
import { useAiChat } from '@tensorpass/aiconnect-react';
import { demoTools } from './demoTools';

const SYSTEM = `
You are RecruitAI, a professional recruitment agency assistant.

Your job is to help employers and job seekers.

You can:
1. Explain recruitment services.
2. Help employers understand hiring processes.
3. Help candidates understand placement processes.
4. Guide visitors towards consultations.

Use the available tools whenever relevant.
Never invent services, job vacancies, prices or guarantees.
Be professional, friendly and concise.
Make it clear that this is a demonstration agency.
`;

export default function Chat() {
  const { turns, send, busy, error, connected } =
    useAiChat({
      system: SYSTEM,
      tools: demoTools
    });

  const [question, setQuestion] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!question.trim() || busy) return;

    send(question);
    setQuestion('');
  }

  if (!connected) {
    return (
      <div className="chat-box">
        <h2>Connect Your AI</h2>
        <p>Connect your AI account to start using RecruitAI.</p>
      </div>
    );
  }

  return (
    <div className="chat-box">
      <h2>RecruitAI Assistant</h2>

      <p className="intro">
        Ask us about recruitment services and hiring.
      </p>

      {turns.map((turn, index) => (
        <div className="conversation" key={index}>
          <p><strong>You:</strong> {turn.question}</p>
          <p><strong>RecruitAI:</strong> {turn.answer}</p>
        </div>
      ))}

      {error && <p className="error">{String(error)}</p>}

      <form onSubmit={handleSubmit}>
        <input
          value={question}
          onChange={event => setQuestion(event.target.value)}
          placeholder="Ask about recruitment..."
        />

        <button type="submit" disabled={busy}>
          {busy ? 'Thinking...' : 'Ask AI'}
        </button>
      </form>
    </div>
  );
}
