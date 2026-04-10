import { BotMessageSquare, Sparkles, MessageCircle, Zap } from 'lucide-react'
import { memo, useEffect, useRef, useState } from 'react'
import MarkdownRenderer from '../helper/MarkdownRenderer'
import IdealScreen from './ui/IdealScreen'
import toast from 'react-hot-toast'
import Loader from './ui/Loader'


const ChatUI = ({ loading, error, response, axiosError, isChatLoading }) => {
    const chatEndRef = useRef(null)
    const errorMessage = axiosError?.data?.error?.message || axiosError?.message || error;

    // Smooth scroll to bottom on response change
    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
        }
    }, [response, loading])
    useEffect(() => {
        if (errorMessage) {
            toast.error(errorMessage, errorToastTheme);


        }
    }, [errorMessage, error, axiosError]);
    if (isChatLoading) return <Loader />
    return (
        <>
            <div className="flex-1 w-full overflow-y-auto scroll-smooth bg-gray-50 dark:bg-gray-950">
                <div className="mx-auto flex h-full flex-col">
                    {response && response.length > 0 ? (
                        <div className="flex h-full w-full flex-col gap-4 overflow-y-auto p-2 pb-10 sm:gap-6 sm:p-6">
                            {response?.map((ele) => (
                                <div key={ele.timestamp} className="flex flex-col gap-2 sm:gap-3 animate-fadeIn">
                                    <div className="flex justify-end">
                                        <div className="max-w-[90%] px-3 wrap-break-word rounded-2xl rounded-br-none bg-linear-to-r from-blue-600 to-blue-500 text-white shadow-md transition-shadow hover:shadow-lg sm:max-w-[75%] sm:px-4">
                                            <p className="text-sm leading-relaxed sm:text-sm">{ele.request}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start justify-start gap-2 sm:gap-3">
                                        <div className="mt-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-400 to-blue-600 shadow-md sm:h-8 sm:w-8">
                                            <BotMessageSquare className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                                        </div>

                                        <div className="max-w-[90%] rounded-2xl rounded-bl-none border  border-gray-200 bg-white px-3 py-2 text-gray-900 shadow-md transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:shadow-lg dark:hover:shadow-xl sm:max-w-[85%] sm:px-4 sm:py-3">
                                            <div className="prose prose-sm dark:prose-invert max-w-none overflow-x-auto sm:prose-base">
                                                <MarkdownRenderer>{ele.response}</MarkdownRenderer>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {loading && (
                                <div className="flex items-start justify-start gap-2 sm:gap-3">
                                    <div className=" mt-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-blue-400 to-blue-600 shadow-md sm:h-8 sm:w-8">
                                        <div className=" h-3 w-3 sm:h-4 sm:w-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                                    </div>
                                    <div className="rounded-2xl rounded-bl-none border border-gray-200 bg-white px-3 py-4 shadow-md dark:border-gray-700 dark:bg-gray-800 dark:shadow-lg sm:px-4 sm:py-3">
                                        <div className="flex flex-row gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400 animate-bounce"></div>
                                            <div className="w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400 animate-bounce [animation-delay:-.3s]"></div>
                                            <div className="w-2 h-2 rounded-full bg-blue-700 dark:bg-blue-400 animate-bounce [animation-delay:-.5s]"></div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={chatEndRef} />
                        </div>
                    ) : (
                        <IdealScreen />
                    )}
                </div>
            </div>
        </>
    )
}

export default memo(ChatUI);

const errorToastTheme = {
    position: "top-right",
    duration: 5000,
    style: {
        border: "1px solid #f87171",
        padding: "14px 16px",
        color: "#7f1d1d",
        background: "#fef2f2",
        borderRadius: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontSize: "14px",
    },
    iconTheme: {
        primary: "#dc2626",
        secondary: "#fff",
    },
}