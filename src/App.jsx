import Sentencja from "./Sentencja";

function App(){
  return (
    <main>
      <h1>Sentencje</h1>
      <Sentencja tekst="Strach zabija umysł." autor="Frank Herbert, Diuna" />
      <Sentencja tekst="Zima nadchodzi." autor="George R.R. Martin, Gra o tron" />
    </main>
  );
}

export default App;