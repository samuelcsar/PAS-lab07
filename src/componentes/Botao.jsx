import React from 'react'
import './Botao.css'

const Botao = ({texto, tipo, onClick}) => {
  return (
    <button className={`botao ${tipo}`} onClick={onClick}>
        {texto}
    </button>
  )
}

export default Botao