import { GoogleGenAI }
from "@google/genai";

import {

NextResponse

}

from "next/server";

const ai = new GoogleGenAI({

apiKey:

process.env.GEMINI_API_KEY!

});

export async function POST(

req: Request

){

try{

const body=

await req.json();

const {

message

}=body;

const response=

await ai.models.generateContent({

model:

"gemini-2.0-flash",

contents:`

You are a customer support agent.

Rules:

- Reply briefly
- Ask questions when missing info
- Never hallucinate
- Sound helpful

Customer Message:

${message}

Reply:

`

});

return NextResponse.json({

reply:

response.text

});

}

catch(error){

console.log(error);

return NextResponse.json(

{

error:

"generation failed"

},

{

status:500

}

)

}

}