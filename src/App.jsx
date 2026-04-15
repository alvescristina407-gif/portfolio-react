import Sobre from "./components/Sobre";
import Projetos from "./components/Projetos";
import Contato from "./components/Contato";
import "./App.css";

function App() {
  return (
    <main>
      <h1>Meu Portfólio</h1>

      <Sobre />
      <Projetos />
      <Contato />
    </main>
  );
}

export default App;