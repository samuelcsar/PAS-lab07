import React from "react"
import CaixaDeTexto from "./CaixaDeTexto"
import Botao from "./Botao"
import Senha from "./Senha"

const Formulario = () => {
  const handleEnviar = (e) => {
    e.preventDefault()  // evitar o reload da página
    alert("Dados enviados!")
  }

  const handleCancelar = (e) => {
    e.preventDefault()
    alert("Envio cancelado!")
  }

  return (
    <form>
      <div>
        <label>
          <CaixaDeTexto placeholder="Digite seu nome" />
        </label>
      </div>

      <div>
        <label>
          <CaixaDeTexto placeholder="Digite seu sobrenome" />
        </label>
      </div>

      <div>
        <label>
          <CaixaDeTexto placeholder="Digite seu e-mail" tipo="email" />
        </label>
      </div>

      <div>
        <label>
          <Senha placeholder="Digite sua senha" />
        </label>
      </div>

      <div className="botoes">
        <Botao texto="Enviar" tipo="enviar" onClick={handleEnviar} />
        <Botao texto="Cancelar" tipo="cancelar" onClick={handleCancelar} />
      </div>
    </form>
  )
}

export default Formulario