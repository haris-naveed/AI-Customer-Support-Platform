"use client";

import {

useEffect,
useState

} from "react";

import {

collection,

query,

orderBy,

limit,

onSnapshot,

addDoc,

serverTimestamp,

updateDoc,

doc

}

from "firebase/firestore";

import {

db

}

from "@/lib/firebase";

interface Props{

conversationId:string

}

export default function AISuggestions({

conversationId

}:Props){

const [

suggestion,

setSuggestion

]=useState("");

const [

loading,

setLoading

]=useState(false);

useEffect(()=>{

if(!conversationId)return;

const q=query(

collection(

db,

"conversations",

conversationId,

"suggestions"

),

orderBy(

"createdAt",

"desc"

),

limit(1)

)

const unsub=

onSnapshot(

q,

(snapshot)=>{

if(

snapshot.docs.length

){

setSuggestion(

snapshot.docs[0]

.data().text

)

}

}

)

return ()=>unsub()

},[conversationId])

const generateSuggestion=async()=>{

setLoading(true)

const res=

await fetch(

"/api/ai/reply",

{

method:"POST",

headers:{

"Content-Type":

"application/json"

},

body:

JSON.stringify({

message:suggestion

})

}

)

const data=

await res.json()

await addDoc(

collection(

db,

"conversations",

conversationId,

"suggestions"

),

{

text:data.reply,

createdAt:

serverTimestamp()

}

)

setLoading(false)

}

const sendReply=async()=>{

if(!suggestion)return;

await addDoc(

collection(

db,

"conversations",

conversationId,

"messages"

),

{

text:suggestion,

sender:"admin",

source:"ai",

timestamp:

serverTimestamp()

}

)

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

lastMessage:suggestion,

updatedAt:

serverTimestamp()

}

)

}

return(

<div className="w-96 border-l p-4">

<h2>

AI Suggestions

</h2>

<textarea

className="border w-full h-48 p-2"

value={suggestion}

onChange={(e)=>

setSuggestion(

e.target.value

)

}

/>

<div className="flex gap-2 mt-2">

<button

onClick={generateSuggestion}

className="border px-3 py-2"

>

{

loading ?

"Generating..."

:

"Regenerate"

}

</button>

<button

onClick={sendReply}

className="border px-3 py-2"

>

Send

</button>

</div>

</div>

)

}