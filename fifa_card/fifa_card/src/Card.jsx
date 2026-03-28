import React from 'react'
import "./card.css"

const Card = ({player}) => {
  return (
    <div className="totall">
      <div className='fifa-card'>
      <div className="part_1">
        <div className="cordoner">
           <span>{player.power}</span>
           <span>{player.post}</span>
           <img style={{width : "30px", height:"30px"}} src={player.country} alt="" />
           <img style={{width : "30px", height:"30px"}} src={player.team} alt="" />
        </div>
        <img style={{width :"150px", height:"150px"}} src={player.img} alt="" />
        <img src={player.character} alt="" className="character" />
      </div>
      <div className="n_age">
        <span>{player.name}</span>
        <span>{player.Age}</span>
      </div>
      <div className="part_2">
       <span>{player.PAC}</span>
       <span>{player.DRI}</span>
       <span>{player.SHO}</span>
       <span>{player.DEF}</span>
       <span>{player.PAS}</span>
       <span>{player.PHY}</span>
      </div>
     </div>
     <dialog id="history">
      <p>{player.history}</p>
      <button className='close' onClick={() => document.getElementById('history').close()}>close</button>
     </dialog>
     <button onClick={() => document.getElementById('history').showModal()}>our history</button>
    </div>
    
  )
}

export default Card
