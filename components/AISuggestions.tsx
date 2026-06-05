"use client";

import {

useEffect,
useState

}

from "react";

import {

addDoc,
collection,
doc,
serverTimestamp,
updateDoc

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

useEffect(()=>{

setSuggestion(

"Ask customer for more details regarding the issue."

)

},[conversationId])

const regenerate=async()=>{

setSuggestion(

"Could you provide additional information so I can assist you better?"

)

}

const sendSuggestion=async()=>{

if(

!conversationId ||

!suggestion.trim()

)return;

try{

/*

ADD MESSAGE

*/

await addDoc(

collection(

db,

"conversations",

conversationId,

"messages"

),

{

text:

suggestion,

sender:

"admin",

source:

"ai_suggestion",

timestamp:

serverTimestamp()

}

)

/*

UPDATE CONVERSATION

*/

await updateDoc(

doc(

db,

"conversations",

conversationId

),

{

lastMessage:

suggestion,

lastSender:

"admin",

updatedAt:

serverTimestamp()

}

)

/*

CLEAR INPUT

*/

setSuggestion("")

}

catch(err){

console.log(err)

}

}

return(

<div className="w-[340px] border-l border-zinc-800 bg-zinc-950 p-5 flex flex-col">

<h2 className="font-semibold text-lg mb-4">

AI Suggestions

</h2>

<textarea

value={suggestion}

onChange={(e)=>

setSuggestion(

e.target.value

)

}

className="

flex-1

bg-zinc-900

rounded-xl

p-4

resize-none

outline-none

border

border-zinc-800

"

/>

<div className="flex gap-3 mt-4">

<button

onClick={regenerate}

className="

px-4

py-2

rounded-lg

bg-zinc-800

"

>

Regenerate

</button>

<button

onClick={sendSuggestion}

className="

px-4

py-2

rounded-lg

bg-indigo-600

"

>

Send

</button>

</div>

</div>

)

}