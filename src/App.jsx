import Chatinput from "./Chatinput"
import ChatMessage from "./ChatMessage"

function App() {
 
  return(
    <>
    <Chatinput/>
    <ChatMessage sender="bot" message={"hello i am bot,"}/>
    <ChatMessage sender="user" message={"hi i am yugandhar"}/>
    </>
  )

}

export default App
