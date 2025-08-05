import './App.css';
import Home from '../src/home/Home';
import Loja from '../src/loja/Loja';
import Lancamentos from '../src/lancamentos/Lancamentos';
import Liquidacao from '../src/liquidacao/Liquidacao';
import Novidades from '../src/novidades/Novidades';
import QuemSomos from '../src/quem-somos/QuemSomos';
import Contato from '../src/contato/Contato';
import Carrinho from '../src/carrinho/Carrinho';

function App() {
  return (
    <div>
      <Home/>
      <Loja/>
      <Lancamentos/>
      <Liquidacao/>
      <Novidades/>
      <QuemSomos/>
      <Contato/>
      <Carrinho/>
    </div>
  )
}

export default App;
