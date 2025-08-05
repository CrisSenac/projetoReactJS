import React, { useState } from 'react';
 
function Formulario(){
    const[nome, setNome] = useState("");
    const[senha,setSenha] = useState("");
    return(
    <div>
        <h1>Formulario</h1>
        <form action="">
            <label htmlFor="nome">Entre com seu nome</label>
            <input type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)}/> <br />
            <label htmlFor="senha">Entre com sua senha:</label>
            <input type="passaword" id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} /> <br />
            <button onClick={()=>alert("Olá!") }> Entrar </button>
        </form>
    </div>
    );
}
export default Formulario;