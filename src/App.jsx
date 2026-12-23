
import { useAiConnect } from '@tensorpass/aiconnect-react';
import Chat from './Chat';

function ConnectButton() {
  const { state, openPicker } = useAiConnect();

  return (
    <button onClick={openPicker}>
      {state.status === 'connected'
        ? `Connected: ${state.providerName}`
        : 'Connect AI Account'}
    </button>
  );
}

export default function App() {
  return (
    <div>
      <header>
        <h2>RecruitAI</h2>
        <ConnectButton />
      </header>

      <main>
        <section className="hero">
          <h1>Smarter Recruitment Starts Here</h1>
          <p>
            Discover recruitment solutions for businesses
            and career opportunities for professionals.
          </p>
          <a href="#assistant">Talk to Our AI Assistant</a>
        </section>

        <section className="services">
          <h2>Our Recruitment Services</h2>

          <div className="service-grid">
            <article>
              <h3>Permanent Recruitment</h3>
              <p>Find the right talent for your business.</p>
            </article>

            <article>
              <h3>Executive Search</h3>
              <p>Identify experienced leadership professionals.</p>
            </article>

            <article>
              <h3>Candidate Placement</h3>
              <p>Connect professionals with suitable employers.</p>
            </article>
          </div>
        </section>

        <section id="assistant">
          <Chat />
        </section>
      </main>

      <footer>
        RecruitAI — AI-powered recruitment demonstration.
      </footer>
    </div>
  );
}
