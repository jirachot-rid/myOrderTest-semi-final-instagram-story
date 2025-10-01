import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleUser } from '@fortawesome/free-solid-svg-icons'

function AskQuestionSticker({ x = 0, y = 0, proPic = null }) {
  return (
    <>
        <div 
        className="flex flex-col absolute z-30" 
        style={{ top: `${y}px`, left: `${x}px` }}
        >
        <div className="relative flex justify-center">
            {proPic ? ( <img src={proPic} alt="profile" className="absolute w-10 h-10 rounded-full -top-6 left-1/2 -translate-x-1/2 border-2 border-white bg-white"/>)
            :
            (
            <div className="absolute w-10 h-10 rounded-full -top-6 left-1/2 -translate-x-1/2 border-2 border-white bg-white text-gray-300 flex items-center justify-center">
                <FontAwesomeIcon icon={faCircleUser} className="!w-full !h-full block" />
            </div>
            )}

            <div className="flex flex-col bg-white rounded-lg py-4 px-4 w-[280px]">
            <div className="flex font-display justify-center w-full text-2xl font-light text-gray-700 mt-6">
                Ask me a question
            </div>
            <div className="flex font-display bg-gray-200 rounded-md py-4 px-8 justify-center w-full text-sm font-light mt-4 text-gray-500 hover:cursor-pointer">
                Type something...
            </div>
            </div>
        </div>
        </div>
    </>
  )
}

export default AskQuestionSticker
