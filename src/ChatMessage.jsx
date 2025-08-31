

import chatBot from './assets/chatBot.jpg';
import user from './assets/user.png';

function ChatMessage({sender , message}){

    if(sender==='user'){
        return(
            <div>
                {message}
                <img width="50" src={user} alt="user" />
            </div>
           
        )
    }else{
        return(
            <div>
                <img width="50" src={chatBot} alt="Chatbot" />
                {message}
            </div>
        )

    }
}

export default ChatMessage;