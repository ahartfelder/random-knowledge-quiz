'use client';

import { useState } from "react";
import { STATEMENTS, PLAYERS } from "../data/quiz-data";

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function Home() {
  const [screen, setScreen] = useState("start");
  const [numPlayers, setNumPlayers] = useState(1);
  const [playerNames, setPlayerNames] = useState(["", ""]);
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [scores, setScores] = useState([0, 0, 0, 0]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [burst, setBurst] = useState(false);

  function startGame() {
    setQuestions(shuffle(STATEMENTS).slice(0, 10));
    setQIndex(0);
    setScores(Array(numPlayers).fill(0));
    setCurrentPlayer(0);
    setAnswered(null);
    setBurst(false);
    setScreen("game");
  }

  function handleAnswer(choice) {
    if (answered) return;
    const q = questions[qIndex];
    const correct = (choice === "verdade") === q.truth;
    setAnswered(correct ? "correct" : "wrong");
    if (correct) {
      const ns = [...scores];
      ns[currentPlayer] += 1;
      setScores(ns);
      setBurst(true);
      setTimeout(() => setBurst(false), 600);
    }
  }

  function nextQuestion() {
    const next = qIndex + 1;
    if (next >= questions.length) { setScreen("result"); return; }
    setQIndex(next);
    setCurrentPlayer((currentPlayer + 1) % numPlayers);
    setAnswered(null);
  }

  const names = playerNames.slice(0, numPlayers).map((n, i) => n.trim() || PLAYERS[i]);

  function getWinner() {
    const max = Math.max(...scores.slice(0, numPlayers));
    return names.filter((_, i) => scores[i] === max);
  }

  return (
    <>
      <div className={`app ${burst ? "app--burst" : ""}`}>

        {/* TELA INICIAL */}
        {screen === "start" && (
          <div className="screen">
            <div className="emoji-hero">🧠</div>
            <h1 className="big-title">Verdade<br /><span className="yellow">ou Mito?</span></h1>
            <p className="subtitle">Quiz de curiosidades absurdas para jogar com os amigos. Quem sabe mais?</p>
            <button className="btn btn-yellow" onClick={() => setScreen("setup")}>Jogar Agora →</button>
            <div className="chips-row">
              <span className="chip">10 rodadas</span>
              <span className="chip">1 ou 2 jogadores</span>
              <span className="chip">fatos incríveis</span>
            </div>
          </div>
        )}

        {/* CONFIGURAÇÃO */}
        {screen === "setup" && (
          <div className="screen">
            <button className="back" onClick={() => setScreen("start")}>← voltar</button>
            <h2 className="screen-title">Quem vai jogar?</h2>
            <div className="count-row">
              {[1, 2].map((n) => (
                <button 
                  key={n} 
                  className={`count-btn ${numPlayers === n ? "active" : ""}`} 
                  onClick={() => setNumPlayers(n)}
                >
                  {n === 1 ? "Solo" : "2 jogadores"}
                </button>
              ))}
            </div>
            <div className="input-list">
              {Array.from({ length: numPlayers }, (_, i) => (
                <div key={i} className="input-row">
                  <span className="input-emoji">{["🎮","🕹️"][i]}</span>
                  <input
                    className="name-input"
                    placeholder={PLAYERS[i]}
                    value={playerNames[i]}
                    onChange={(e) => { 
                      const ns = [...playerNames]; 
                      ns[i] = e.target.value; 
                      setPlayerNames(ns); 
                    }}
                    maxLength={16}
                  />
                </div>
              ))}
            </div>
            <button className="btn btn-yellow" onClick={startGame}>Começar! 🚀</button>
          </div>
        )}

        {/* JOGO */}
        {screen === "game" && questions.length > 0 && (
          <div className="screen screen-game">
            <div className="top-bar">
              <div className="prog-wrap">
                <div className="prog-fill" style={{ width: `${((qIndex + 1) / questions.length) * 100}%` }} />
              </div>
              <div className="top-meta">
                <span className="q-num">Pergunta {qIndex + 1} / {questions.length}</span>
                <span className="turn-tag">{numPlayers > 1 && <>Vez de <strong>{names[currentPlayer]}</strong></>}</span>
              </div>
            </div>

            <div className="score-row">
              {names.map((name, i) => (
                <div key={i} className={`score-chip ${i === currentPlayer ? "score-chip-active" : ""}`}>
                  <span className="chip-name">{name}</span>
                  <span className="chip-pts">{scores[i]}</span>
                </div>
              ))}
            </div>

            <div className={`q-card ${answered === "correct" ? "q-card-ok" : answered === "wrong" ? "q-card-err" : ""}`}>
              <p className="q-text">"{questions[qIndex].text}"</p>
              {answered && (
                <div className="fact">
                  <span className="fact-icon">{answered === "correct" ? "✅" : "❌"}</span>
                  <div>
                    <strong className={answered === "correct" ? "green" : "red"}>
                      {answered === "correct" ? "Acertou! +1 ponto" : `Errou! Era ${questions[qIndex].truth ? "VERDADE" : "MITO"}.`}
                    </strong>
                    <p className="fact-text">💡 {questions[qIndex].fact}</p>
                  </div>
                </div>
              )}
            </div>

            {!answered ? (
              <div className="ans-btns">
                <button className="ans-btn ans-green" onClick={() => handleAnswer("verdade")}>✅ Verdade</button>
                <button className="ans-btn ans-red" onClick={() => handleAnswer("mito")}>❌ Mito</button>
              </div>
            ) : (
              <button className="btn btn-yellow" onClick={nextQuestion}>
                {qIndex + 1 < questions.length ? "Próxima →" : "Ver Resultado 🏆"}
              </button>
            )}
          </div>
        )}

        {/* RESULTADO */}
        {screen === "result" && (
          <div className="screen">
            {numPlayers === 1 ? (
              <>
                <div className="emoji-hero">
                  {scores[0] >= 8 ? "🧠" : scores[0] >= 5 ? "👏" : "📚"}
                </div>
                <h2 className="big-title" style={{ fontSize: "clamp(36px,8vw,64px)" }}>
                  {scores[0] >= 8
                    ? <><span className="yellow">Impressionante!</span></>
                    : scores[0] >= 5
                    ? <><span className="yellow">Muito bem!</span></>
                    : <>Pode<br /><span className="yellow">melhorar!</span></>}
                </h2>
                <div className="solo-score-card">
                  <span className="solo-label">Sua pontuação</span>
                  <span className="solo-pts">{scores[0]}<span className="solo-total"> / {questions.length}</span></span>
                  <span className="solo-msg">
                    {scores[0] >= 8 ? "Você é um gênio das curiosidades! 🎯" :
                     scores[0] >= 5 ? "Bom desempenho! Continue aprendendo. 🌟" :
                     "Não desanime — cada erro é um aprendizado! 💡"}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="emoji-hero">🏆</div>
                <h2 className="big-title" style={{ fontSize: "clamp(36px,8vw,64px)" }}>
                  {getWinner().length === 1
                    ? <><span className="yellow">{getWinner()[0]}</span><br />venceu!</>
                    : <>Empate<br /><span className="yellow">incrível!</span></>}
                </h2>
                <div className="final-list">
                  {names
                    .map((name, i) => ({ name, score: scores[i] }))
                    .sort((a, b) => b.score - a.score)
                    .map((item, rank) => (
                      <div key={rank} className={`final-row ${rank === 0 ? "final-row-first" : ""}`}>
                        <span className="rank-icon">{["🥇","🥈"][rank]}</span>
                        <span className="final-name">{item.name}</span>
                        <span className="final-pts">{item.score} pts</span>
                      </div>
                    ))}
                </div>
              </>
            )}
            <div className="result-btns">
              <button className="btn btn-yellow" onClick={startGame}>Jogar de Novo 🔄</button>
              <button className="btn btn-ghost" onClick={() => setScreen("start")}>Início</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
