import { MessageCircle, Sparkles, Zap, ChevronRight } from 'lucide-react'
import InfinityAnimation from './InfinityAnimation'

const IdealScreen = () => {
    return (
        <div className="flex flex-col items-center pt-3 w-full ">
            <div className="w-full max-w-sm p-6  backdrop-blur-md rounded-2xl ">
                <div className="flex justify-center mb-5">

                    <InfinityAnimation />
                </div>
                <div className="text-center mb-6">
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-slate-900 to-slate-600 dark:from-white dark:to-zinc-400 mb-1.5">
                        Welcome to AI Assistant
                    </h1>
                    <p className="text-slate-700 dark:text-zinc-400 text-xs leading-relaxed max-w-62.5 mx-auto">
                        Ask me anything. I'm here to help with questions, explanations, and code.
                    </p>
                </div>


            </div>
        </div>
    )
}

export default IdealScreen