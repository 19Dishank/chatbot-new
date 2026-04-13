import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { generateContent } from '../services/generateContent';
import Header from './ui/Header';
// import ChatUI from './ChatUI';
const ChatUI = lazy(() => import("./ChatUI"))
import Ask from './Ask';
import { interceptorErrors } from '../configs/openrouterClient';
import Sidebar from './ui/Sidebar';
import toast from 'react-hot-toast';
import Loader from './ui/Loader';

const ChatBot = () => {
    const [model, setModel] = useState("openai/gpt-oss-120b:free")
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [response, setResponse] = useState([]);
    const [loading, setLoading] = useState(false);
    const [query, setQuery] = useState("");
    const [error, setError] = useState(null);
    const [chatTitle, setChatTitle] = useState("")
    const [currentChatId, setCurrentChatId] = useState(null);
    const [isChatSaved, setIsChatSaved] = useState(false)
    const [axiosError, setAxiosError] = useState(undefined)
    const [isChatLoading, setIsChatLoading] = useState(false)
    // console.log("ChatBot.jsx ", response)
    // const handleGenerateClick = async () => {

    // };

    const handleGenerateClick = useCallback(async () => {
        if (!query.trim()) {
            setError("Please enter a prompt.");
            return;
        }
        try {
            console.log("[OpenRouter] Request started...");
            setLoading(true);
            setError("");
            const text = await generateContent(query, model, response);
            const communication = {
                request: query,
                response: text,
                timestamp: new Date().toISOString(),
            };
            // console.log("[OpenRouter] Stored:", communication);
            setResponse((prev) => {
                const updated = [...prev, communication];
                // console.log("Updated array:", updated);
                return updated;
            });
        } catch (err) {
            console.error("[OpenRouter] Error:", err);
            setError(err.message || "Failed to generate response. Please try again.");
        } finally {
            setQuery("");
            setLoading(false);
        }
    }, [query, model, response])

    const handleKeyDown = useCallback((e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleGenerateClick();
        }
    }, [handleGenerateClick]);

    // Auto-save when user leaves the page
    useEffect(() => {
        const handleBeforeUnload = () => {
            autoSaveChat();
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [currentChatId, response]);

    const handleSaveConvo = useCallback(() => {
        // If chat is already saved, update it instead of creating new
        if (isChatSaved && currentChatId) {
            const chats = JSON.parse(localStorage.getItem('convo')) || [];
            const chatIndex = chats.findIndex(chat => new Date(chat.id).getTime() === new Date(currentChatId).getTime());

            if (chatIndex !== -1) {
                chats[chatIndex].data = response;
                localStorage.setItem('convo', JSON.stringify(chats));
                toast.success(`Chat updated: ${chats[chatIndex].title}`, { duration: 1000 });
                // console.log("Chat updated:", chats[chatIndex].title);

                return;
            }
        }

        // If chat is not saved, prompt for title and create new save
        let title = prompt("Please enter Chat Title", "Chat 1");
        if (title == null || title === "") {
            return;
        }

        const prev = JSON.parse(localStorage.getItem('convo')) || [];
        const newItem = {
            id: new Date(),
            title: title,
            data: response,
            isSaved: true
        };

        const updated = [...prev, newItem];
        localStorage.setItem('convo', JSON.stringify(updated));
        setCurrentChatId(newItem.id);
        setChatTitle(title);
        setIsChatSaved(true);
        // console.log("Chat saved:", newItem.title);
        toast.success(`Chat Saved: ${newItem.title}`)
    }, [isChatSaved, currentChatId, response])

    const autoSaveChat = useCallback(async () => {
        if (currentChatId && response.length > 0) {
            const chats = await JSON.parse(localStorage.getItem('convo')) || [];
            const chatIndex = await chats.findIndex(chat => new Date(chat.id).getTime() === new Date(currentChatId).getTime());

            if (chatIndex !== -1) {
                chats[chatIndex].data = response;
                localStorage.setItem('convo', JSON.stringify(chats));
                // toast.success(`Chat auto-saved: ${chats[chatIndex].title}`);
                // console.log("Chat auto-saved:", chats[chatIndex].title);
            }
        }
    }, [currentChatId, response]);


    const handleLoadConvo = useCallback(async (conversation) => {
        setIsChatLoading(true);

        try {
            await autoSaveChat();

            requestIdleCallback(() => {
                setResponse(conversation.data);
                setChatTitle(conversation.title);
                setCurrentChatId(conversation.id);
                setIsChatSaved(conversation.isSaved);
                setIsChatLoading(false);
            });
        } catch (error) {
            console.error(error);
            setIsChatLoading(false);
        }
    }, [autoSaveChat]);

    const handleNewChat = useCallback(() => {
        if (response.length === 0) return
        autoSaveChat();
        setIsSidebarOpen(false)
        setResponse([]);
        setQuery("");
        setChatTitle("");
        setCurrentChatId(null);
        setIsChatSaved(false);
        // console.log("New chat Loaded")
    }, [autoSaveChat])
    useEffect(() => {
        setAxiosError(interceptorErrors)
    }, [interceptorErrors])
    return (
        <Suspense
            fallback={<>
                <div className='flex h-screen w-full justify-center items-center bg-gray-50 dark:bg-gray-950'>
                    <Loader />
                </div>
            </>}
        >
            <div className="flex h-screen w-full bg-gray-50 dark:bg-gray-950 overflow-hidden font-sans relative">
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 z-20 bg-gray-900/50 backdrop-blur-sm md:hidden dark:bg-gray-900/80"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                <div
                    className={`fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
                >

                    <Sidebar
                        setTitle={setChatTitle}
                        currentChatId={currentChatId}
                        setResponse={setResponse}
                        onLoadConvo={handleLoadConvo}
                        handleNewChat={handleNewChat}
                        setIsSidebarOpen={setIsSidebarOpen}
                    />
                </div>

                <div className="flex w-full flex-1 flex-col h-full relative min-w-0">
                    <Header
                        setChatTitle={setChatTitle}
                        response={response}
                        setIsSidebarOpen={setIsSidebarOpen}
                        isSidebarOpen={isSidebarOpen}
                        handleSaveConvo={handleSaveConvo}
                        chatTitle={chatTitle}
                        isChatSaved={isChatSaved}
                    />

                    <ChatUI
                        isChatLoading={isChatLoading}
                        error={error}
                        response={response}
                        loading={loading}
                        axiosError={axiosError}
                    />

                    <Ask
                        model={model}
                        response={response}
                        isChatSaved={isChatSaved}
                        setModel={setModel}
                        handleGenerateClick={handleGenerateClick}
                        handleKeyDown={handleKeyDown}
                        loading={loading}
                        query={query}
                        setQuery={setQuery}
                    />
                </div>
            </div>
        </Suspense>
    );
}

export default ChatBot