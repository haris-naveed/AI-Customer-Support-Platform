"use client";

import {

collection,

onSnapshot

}

from "firebase/firestore";

import {

db

}

from "@/lib/firebase";

import {

useEffect,

useState

}

from "react";

export default function DashboardStats(){

const [stats,setStats]=useState({

active:0,

pending:0,

ai:0,

human:0

})

useEffect(()=>{

const unsub=

onSnapshot(

collection(db,"conversations"),

(snapshot)=>{

const data=

snapshot.docs.map(

d=>d.data()

)

setStats({

active:

data.filter(

c=>c.status==="active"

).length,

pending:

data.filter(

c=>

c.status==="pending"

||

c.status==="waiting_customer"

).length,

ai:

data.filter(

c=>c.handledBy==="ai"

).length,

human:

data.filter(

c=>c.handledBy==="human"

).length

})

}

)

return ()=>unsub()

},[])

return(

<div className="grid grid-cols-4 gap-5 p-6">

<Card title="Active" value={stats.active}/>

<Card title="Pending" value={stats.pending}/>

<Card title="AI" value={stats.ai}/>

<Card title="Human" value={stats.human}/>

</div>

)

}

function Card({

title,

value

}:any){

return(

<div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">

<p className="text-zinc-400">

{title}

</p>

<h1 className="text-3xl font-bold mt-2">

{value}

</h1>

</div>

)

}