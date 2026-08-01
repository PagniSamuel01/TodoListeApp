'use client'

import { useEffect, useState } from "react"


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
    if(texte!=="")
  SetList([...list,{id:Date.now(),texte:texte}])
  else{
    alert("Entrer une tache non vide")
  }
} 
SetTexte("")

}
useEffect(()=> {
 localStorage.setItem("tache",JSON.stringify(list)) 
 
},[list])
return(
  <div className="menu_todo">
    <h1>Entrer une tache</h1>
  <input type="text" value={texte} onChange={(e)=>SetTexte(e.target.value)} className="texte_input"/>
  <button onClick={todoApp}>
    {modifier!==""?"Valider":"Ajouter"}
  </button> 
  <div className="contenu_tache">
    {list.map((tache)=>(<ol key={tache.id} >
   <div className="taches">
      <span className="date_tache">{new Date().getHours()+"h"+new Date().getMinutes()}</span> {tache.texte}
         <button type="button" onClick={()=>{SetModifer(tache.id);SetTexte(tache.texte);}}>Modifier</button>
         <button type="button" onClick={()=>{SetList(list.filter((task)=>task.id!==tache.id))}}>Supprimer</button>
   </div> 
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
