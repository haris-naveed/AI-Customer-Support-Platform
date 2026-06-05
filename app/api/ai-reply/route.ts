import { GoogleGenAI } from "@google/genai";

import { NextResponse } from "next/server";

const ai = new GoogleGenAI({

apiKey:

process.env.GEMINI_API_KEY!

})

export async function POST(

req:Request

){

try{

const body=

await req.json()

const {

message

}=body

const response=

await ai.models.generateContent({

model:"gemini-2.5-flash",

contents:

`Customer says:

${message}

Generate customer support reply.`

})

return NextResponse.json({

reply:

response.text

})

}

catch(err){

console.log(err)

return NextResponse.json(

{

reply:

"Sorry, could you provide more details?"

}

)

}

}