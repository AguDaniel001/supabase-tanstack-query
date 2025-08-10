import { BubbleChat } from 'flowise-embed-react'

function ChatBot() {
  return (
    <BubbleChat
      chatflowid="d5b96781-01e6-4907-ac41-658ceb4f0285"
      apiHost="https://flowise.chatzena.online"
      chatflowConfig={{
        /* Chatflow Config */
      }}
      observersConfig={{
        /* Observers Config */
      }}
      theme={{
        button: {
          backgroundColor: '#151516',
          right: 20,
          bottom: 20,
          size: 48,
          dragAndDrop: true,
          iconColor: 'white',
          customIconSrc:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBizDqoSE0gDB0exeutQhyFHdQBFVka9iEiQ&s',
          autoWindowOpen: {
            autoOpen: false,
            openDelay: 2,
            autoOpenOnMobile: false,
          },
        },
        tooltip: {
          showTooltip: false,
          tooltipMessage: 'Hi There',
          tooltipBackgroundColor: '#151516',
          tooltipTextColor: 'white',
          tooltipFontSize: 14,
        },
        // disclaimer: {
        //   title: 'Disclaimer',
        //   message:
        //     'By using this chatbot, you agree to the <a target="_blank" href="https://flowiseai.com/terms">Terms & Condition</a>',
        //   textColor: 'black',
        //   buttonColor: '#3b82f6',
        //   buttonText: 'Start Chatting',
        //   buttonTextColor: 'white',
        //   blurredBackgroundColor: 'rgba(0, 0, 0, 0.4)',
        //   backgroundColor: 'white',
        // },
        chatWindow: {
          showTitle: true,
          showAgentMessages: true,
          title: 'Omlivion AI',
          titleAvatarSrc:
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBizDqoSE0gDB0exeutQhyFHdQBFVka9iEiQ&s',
          welcomeMessage: "Hello! I'm Omlivion AI. How can I help you today?",
          errorMessage: "Sorry, did'nt get that",
          backgroundColor: '#151515',
          backgroundImage: '',
          height: 700,
          width: 400,
          fontSize: 14,
          starterPrompts: ['Tell me about your pricing?', 'How long is the free demo?'],
          starterPromptFontSize: 15,
          clearChatOnReload: false,
          sourceDocsTitle: 'Sources:',
          renderHTML: true,
          botMessage: {
            backgroundColor: '#212121',
            textColor: '#d6d6d6',
            showAvatar: false,
            avatarSrc:
              'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBizDqoSE0gDB0exeutQhyFHdQBFVka9iEiQ&s',
          },
          userMessage: {
            backgroundColor: '#373737',
            textColor: '#d2d2d2',
            showAvatar: false,
            avatarSrc:
              'https://raw.githubusercontent.com/zahidkhawaja/langchain-chat-nextjs/main/public/usericon.png',
          },
          textInput: {
            placeholder: 'Type your question',
            backgroundColor: '#111010',
            textColor: '#cbcbcb',
            sendButtonColor: '#7b43ea',
            maxChars: 90,
            maxCharsWarningMessage:
              'You exceeded the characters limit. Please input less than 90 characters.',
            autoFocus: true,
            sendMessageSound: true,
            sendSoundLocation: '',
            receiveMessageSound: true,
            receiveSoundLocation: '',
          },
          feedback: {
            color: '#135ac6',
          },
          dateTimeToggle: {
            date: true,
            time: true,
          },
          footer: {
            textColor: '#4b5158',
            text: 'Powered by',
            company: 'Omlivion AI',
            companyLink: 'https://omlivion.com',
          },
        },
      }}
    />
  )
}

export default ChatBot
