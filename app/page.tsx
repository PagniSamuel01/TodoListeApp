'use client'

import { useState } from "react"


function TodoList(){
  const [texte,SetTexte]=useState("")
  const[list,SetList]=useState<{id: number | string, texte: string}[]>([])
  const[modifier,SetModifer]=useState<number | string>("")

const todoApp=()=>{
  if (modifier!==""){
    SetList(
    list.map((tache)=>tache.id===modifier?{id:tache.id, texte:texte}:tache));

    SetModifer("")
  }
  else{
  SetList([...list,{id:Date.now(),texte:texte}])
}
SetTexte("")

}
return(
  <div>
    <h1>Entrer une tache</h1>
  <input type="text" value={texte} onChange={(e)=>SetTexte(e.target.value)}/>
  <button onClick={todoApp}>
    {modifier!==""?"Valider":"Ajouter"}
  </button> 
  <div>
    {list.map((tache)=>(<ol key={tache.id}>
      <li>{tache.texte}
         <button type="button" onClick={()=>{SetModifer(tache.id);SetTexte(tache.texte);}}>Modifier</button>
         <button type="button" onClick={()=>{SetList(list.filter((task)=>task.id!==tache.id))}}>Supprimer</button>
      </li> 
    </ol>))}  
  </div>
</div> 
)

}

export default function App(){
  return(
    <div>
      <TodoList/>
    </div>
  )
}
