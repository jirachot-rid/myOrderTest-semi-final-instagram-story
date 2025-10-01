import { useState } from 'react'
import './App.css'
import AskQuestionSticker from './askQuestionSticker';

function App() {
  const [currentView, setCurrentView] = useState(4);
  const stories = [
    { id: 1, imageUrl: 'https://i.showdown.space/e01/meow.jpg', view: true },
    { id: 2, imageUrl: 'https://i.showdown.space/e01/meow.jpg', view: true },
    { id: 3, imageUrl: 'https://i.showdown.space/e01/meow.jpg', view: true },
    { id: 4, imageUrl: 'https://i.showdown.space/e01/meow.jpg', view: false },
    { id: 5, imageUrl: 'https://i.showdown.space/e01/meow.jpg', view: false },
  ]
  const user = {username: "username", proPic: "https://i.showdown.space/e01/person.jpg"};
  const timePass = "2h";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-200 overflow-hidden">
      <div className="relative w-[620px] h-screen bg-white flex items-center justify-center overflow-hidden">
        <div
          className="relative w-full h-screen bg-cover bg-center" 
          style={{ backgroundImage: `url(${stories.find(story => story.id === currentView).imageUrl})` }}/>

        <div className='flex flex-col absolute w-full z-2 top-0 p-2'>
          <div className="flex w-full">
            {
              stories.map((story) => (
                <div 
                  key={story.id}
                  className={`flex flex-1 h-[2px] mx-[2px] rounded ${story.view ? currentView === story.id ? 'bg-white/50' : 'bg-white': 'bg-white/50'}`}
                  onClick={() => setCurrentView(story.id)}
                />
              ))
            }
          </div>
          <div className='flex flex-row p-2 items-center'>
            <img src={ user.proPic } alt="profile" className='w-8 h-8 rounded-full mr-4  font-display font-bold text-white hover:cursor-pointer'/>
            <div className='font-display font-bold text-white mr-4 hover:cursor-pointer'>{ user.username }</div>
            <div className='font-display font-light text-white'>{ timePass }</div>
          </div>
        </div>

        <AskQuestionSticker x={180} y={500} question="Ask me a question" proPic={user.proPic}/>

        <div className="flex absolute px-4 py-2 w-full z-2 bottom-0">
          <div className="flex w-full font-display font-light rounded-full px-6 py-4 border-[0.5px] border-solid border-gray-200 text-white hover:cursor-pointer">Send Message</div>
        </div>
      </div>
      
    </div>

  )
}

export default App
