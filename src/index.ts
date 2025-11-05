import {WebSocketServer, WebSocket} from "ws";

const wss = new WebSocketServer({port:8080});

interface User {
    socket : WebSocket;
    room : string;
}

let allSockets : User[] = [] ;

wss.on("connection", (socket)=>{

    socket.on("message" ,(message)=>{

        const msg = JSON.parse(message as any);

        if(msg.type == "join"){
            allSockets.push({
                socket,
                room : msg.payload.roomId
            })
        }

        if(msg.type == "chat"){

            const currentUserRoom = allSockets.find((x)=> x.socket==socket)?.room;

            allSockets.forEach((s)=>{
                if(s.room==currentUserRoom){
                    s.socket.send(msg.payload.message);
                }
            })
        }
    })

    // socket.on("disconnect", ()=>{
    //     allSockets = allSockets.filter(x => x.socket!=socket);
    // })

})