import { Edit, Plus, Sparkles, TrashIcon } from 'lucide-react'
import { useEffect, useState, useCallback, memo } from 'react'

const Sidebar = memo(({ onLoadConvo, handleNewChat, setIsSidebarOpen, setResponse, currentChatId, setTitle }) => {
    // console.log("currentChatId: =>", currentChatId)
    const saved = localStorage.getItem('convo');
    const [sidebarItems, setSidebarItems] = useState(() => {
        try {
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error("Failed to parse local storage", error);
            return [];
        }
    });
    const titles = JSON.parse(localStorage.getItem('convo')) || []
    useEffect(() => {
        setSidebarItems(titles)
    }, [saved])

    const handleDeleteChat = useCallback((indexToDelete) => {
        const updatedItems = sidebarItems.filter((_, index) => index !== indexToDelete);
        setSidebarItems(updatedItems);
        setResponse([])
        localStorage.setItem('convo', JSON.stringify(updatedItems));
        handleNewChat()
    }, [sidebarItems]);

    // console.log(sidebarItems)
    const handleLoadChat = useCallback((conversation) => {
        let data = conversation.data;
        // console.log("conversation.id => ", conversation.id)
        if (conversation.id == currentChatId) return
        // console.log(data)
        if (typeof data === 'string') {
            try {
                data = JSON.parse(data);
            } catch (error) {
                console.error("Failed to parse conversation data", error);
                return;
            }
        }
        if (!Array.isArray(data)) {
            console.error("Conversation data is not an array", data);
            return;
        }

        onLoadConvo({ ...conversation, data });
        setIsSidebarOpen(false)
    }, [onLoadConvo, setIsSidebarOpen]);


    const handleEditChatTitle = useCallback((conversation, index) => {
        let title = conversation.title;
        // console.log(title)
        if (title) {
            const newTitle = prompt("Please enter new Chat Title", title);
            if (newTitle && newTitle.trim() !== "") {
                const updatedItems = [...sidebarItems];
                updatedItems[index].title = newTitle;
                setSidebarItems(updatedItems);
                localStorage.setItem('convo', JSON.stringify(updatedItems));
                setTitle(newTitle);
            }
        }
    }, [sidebarItems, setTitle])
    return (
        <>
            <div className="flex h-full w-full flex-col bg-gray-50 border-r border-gray-200 shadow-sm transition-all duration-300 sm:max-w-xs md:w-64 dark:bg-gray-900 dark:border-gray-800">

                <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-200 dark:border-gray-800">
                    <h1 className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                        <Sparkles className="h-5 w-5 text-indigo-500 fill-indigo-500/10 shrink-0" />
                        <span className="truncate">AI Assistant</span>
                    </h1>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-6">

                    <button
                        onClick={handleNewChat}
                        className="flex w-full items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 active:scale-[0.98] cursor-pointer"
                    >
                        <Plus className="h-4 w-4 shrink-0" />
                        <span className="truncate">New Chat</span>
                    </button>


                    <div className="space-y-1">
                        <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                            Recent History
                        </p>

                        <div className="space-y-1">
                            {sidebarItems?.map((ele, index) => {

                                const isActive = currentChatId === ele.id;

                                return (
                                    <div
                                        key={index}
                                        onClick={() => handleLoadChat(ele)}
                                        className={`group relative flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all
                                         ${isActive
                                                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400'
                                                : 'text-gray-600 hover:bg-gray-200/50 dark:text-gray-400 dark:hover:bg-gray-800/50'
                                            }`}
                                    >

                                        {isActive && (
                                            <div className="absolute left-0 h-4 w-1 rounded-r-full bg-indigo-600" />
                                        )}

                                        <span className="truncate capitalize">{ele.title || "Untitled Chat"}</span>

                                        <div className="flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleEditChatTitle(ele, index);
                                                }}
                                                className="rounded-md p-1 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                            >
                                                <Edit className="h-3.5 w-3.5" />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleDeleteChat(index);
                                                }}
                                                className="rounded-md p-1 hover:bg-red-100 dark:hover:bg-red-900/30 text-gray-400 hover:text-red-600"
                                            >
                                                <TrashIcon className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                    <div className="flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors">
                        <div className="h-8 w-8 rounded-full bg-linear-to-tr from-indigo-500 to-purple-500" />
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate">User Name</p>
                        </div>
                    </div>
                </div> */}
            </div>
        </>
    );
});

export default Sidebar