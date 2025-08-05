import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Loja from '../loja/Loja.jsx';
import Lancamentos from '../lancamentos/Lancamentos.jsx';
import Liquidacao from '../liquidacao/Liquidacao.jsx';
import Novidades from '../novidades/Novidades.jsx';
import QuemSomos from '../quem-somos/QuemSomos.jsx'
import Contato from '../contato/Contato.jsx';
import Carrinho from '../carrinho/Carrinho.jsx'

function Home() {
    return (
        <div>
        <h1>Planeje sua próxima aventura!</h1>
        <BrowserRouter>
        <Routes>
            <Route path="/" element ={<Layout />} />
            <Route path="home" element ={<Home />} />
            <Route path="loja" element ={<Loja />} />
            <Route path="lancamentos" element ={<Lancamentos />} />
            <Route path="liquidacao" element ={<Liquidacao />} />
            <Route path="novidades" element ={<Novidades />} />
            <Route path="quem-somos" element ={<QuemSomos />} />
            <Route path="contato" element ={<Contato />} />
            <Route path="carrinho" element ={<Carrinho />} />
        </Routes>
        </BrowserRouter>
        </div>
      
    )
}

export default Home;


