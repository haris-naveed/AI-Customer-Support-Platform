export async function runAutoReply(

message:string

){

const response=

await fetch(

"/api/ai-reply",

{

method:"POST",

headers:{

"Content-Type":

"application/json"

},

body:

JSON.stringify({

message

})

}

)

const data=

await response.json()

return data.reply

}