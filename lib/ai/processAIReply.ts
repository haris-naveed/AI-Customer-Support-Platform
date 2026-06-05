import {

collection,
addDoc,
serverTimestamp,
doc,
getDoc,
updateDoc

} from "firebase/firestore";

import { db } from "@/lib/firebase";

export async function processAIReply(

conversationId:string,
customerMessage:string

){

const conversationRef=

doc(
db,
"conversations",
conversationId
);

const snap=

await getDoc(
conversationRef
);

const conversation=
snap.data();

if(!conversation) return;

if(!conversation.aiEnabled) return;

if(conversation.mode==="human") return;

const res=

await fetch(
"/api/ai/reply",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
message:customerMessage
})
}
)

const data=
await res.json();

await addDoc(

collection(
db,
"conversations",
conversationId,
"messages"
),

{

text:data.reply,

sender:"ai",

source:"ai",

timestamp:
serverTimestamp()

}

)

await updateDoc(

conversationRef,

{

lastMessage:
data.reply,

updatedAt:
serverTimestamp(),

handledBy:
"ai"

}

)

}