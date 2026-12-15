import { useState } from 'react';
import './App.css'

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function cipher(symbol, offset) {
  const position = alphabet.indexOf(symbol.toUpperCase());


  if (position === -1) {
    return symbol;
  }

  const resultPosition = (position + offset) % alphabet.length;
  const result = alphabet[resultPosition];
  return symbol === symbol.toLowerCase() ? result.toLowerCase() : result;
}

function App() {
  const [tekst, setTekst] = useState('PIEROGI');
  const [offset, setoffset] = useState(3);
  const [cipheredIndex, setcipheredIndex] = useState(0); 

  const cipheredText = tekst.split("", cipheredIndex).map((symbol) => cipher(symbol, offset)).join("");

  function cipherFull() {
    setcipheredIndex(tekst.length);
  }

  function cipherNextLetter() {
    setcipheredIndex(Math.min(cipheredIndex + 1, tekst.length));
  }

  return (
    <>
      <input type="text"
        value={tekst}
        onChange={(e) => {
          setTekst(e.target.value);
          setcipheredIndex(0);
        }} />
      <input type="range"
        min={1}
        max={25}
        value={offset}
        onChange={(e) => {
          setoffset(Number(e.target.value));
          setcipheredIndex(0);
        }} />

      <p>klucz: {offset}</p>

      <button onClick={cipherNextLetter}>Zaszyfruj następną literę</button>
      <button onClick={() => cipherFull()}>Zaszyfruj całość</button>
      <button onClick={() => setcipheredIndex(0)}>Wyczyść zaszyfrowany tekst</button>

      <p>{cipheredText}</p>
    </>
  )
}

export default App