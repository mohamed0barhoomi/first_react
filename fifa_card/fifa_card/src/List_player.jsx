import React from 'react'
import Data from './Data'
import Card from './Card'

const List_player = () => {
  return (
    <div style={{display:'flex',gap:"10px", justifyContent:"space-evenly",position:"relative",top:"50px"}}>
      {Data.map((player) => (
        <Card key={player.id} player={player} />
      ))}
    </div>
  )
}

export default List_player
