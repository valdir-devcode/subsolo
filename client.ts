import {WebSocket} from "ws"


const wss = new WebSocket("ws://localhost:1020/ws/sistema")

wss.on("open",()=>{
    wss.send("ping")
})

wss.on("message", (msg)=>{
    const message = msg.toString()
    if(message == "pong") {
        console.log(message);
        wss.send("ping")
    }
})