import { useEffect, useRef, useState } from "react"


function App() {
  const [messages,setMessages] = useState<String []>(["hi there", "are you ok?"]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wsRef = useRef<WebSocket>(null);
  
  useEffect(()=>{
    const wss = new WebSocket("ws://localhost:8080");

    wss.onmessage = (event)=>{
      setMessages((m)=> [...m,event.data])
    }

    wsRef.current = wss;

    wss.onopen=()=>{
      wss.send(JSON.stringify({
        type : "join",
        payload : {
          roomId : "red"
        }
      }))
    }

    return () =>{
      wss.close();
    }

  },[])

  return <div className="h-screen flex justify-center items-center bg-gradient-to-r from-slate-950 to-slate-900">
    <div className="min-h-72 min-w-72 bg-white rounded-lg shadow-2xl border-8 border-gray-300 flex flex-col h-92 w-92 p-4">
      <div className="h-[85%] flex flex-col p-2 gap-3 text-white overflow-y-auto">
        {messages.map((message)=>(
          <div className="">
            <span className="bg-slate-900 p-2 rounded-sm">{message}</span>
          </div>
        ))}
      </div>
      <div className="h-[15%] flex justify-between p-2">
        <input ref={inputRef} className="outline-none rounded-md p-1  " type="text" placeholder="message..."/>
        <button onClick={()=>{
          const msg = inputRef.current?.value;
          wsRef.current?.send(JSON.stringify({
            type : "chat",
            payload : {
              message : msg
            }
          }))
        }} className="flex justify-center items-center bg-slate-950 text-white px-4 py-2 rounded-md">Send</button>
      </div>
    </div>
  </div>
}

export default App
