"use client";

import {

collection,

query,

orderBy,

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

export default function ConversationList({

selected,

setSelected

}:any){

const [

list,

setList

]=useState<any[]>([])

useEffect(()=>{

const q=query(

collection(

db,

"conversations"

),

orderBy(

"updatedAt",

"desc"

)

)

const unsub=

onSnapshot(

q,

(snapshot)=>{

setList(

snapshot.docs.map(

d=>({

id:d.id,

...d.data()

})

)

)

}

)

return ()=>unsub()

},[])

return(

<div className="w-[320px] border-r border-zinc-800 bg-zinc-950 flex flex-col">

<div className="p-4">

<input

placeholder="Search conversations"

className="w-full bg-zinc-900 rounded-lg p-3"

/>

</div>

<div className="overflow-auto">

{

list.map(

(conv)=>(

<div

key={conv.id}

onClick={()=>setSelected(conv.id)}

className={`

p-4

cursor-pointer

border-b

border-zinc-900

${

selected===conv.id

?

"bg-zinc-900"

:

""

}

`}

>

<div className="flex justify-between">

<h2>

{conv.customerName}

</h2>

{

conv.unreadCount>0 && (

<div className="bg-indigo-600 rounded-full px-2">

{conv.unreadCount}

</div>

)

}

</div>

<p className="text-zinc-400 text-sm">

{conv.lastMessage}

</p>

</div>

)

)

}

</div>

</div>

)

}