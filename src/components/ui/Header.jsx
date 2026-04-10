import { Menu, Moon, Sun } from "lucide-react"
import { useCallback, memo, useContext, useEffect } from "react"
import { ThemeContext } from "../../context/ThemeContext"

const Header = memo(({ handleSaveConvo, chatTitle, isChatSaved, setIsSidebarOpen, isSidebarOpen, response }) => {

    const { handleThemeChange, themeMode } = useContext(ThemeContext)
    const toggleSidebar = useCallback(() => {
        setIsSidebarOpen(!isSidebarOpen);
    }, [isSidebarOpen, setIsSidebarOpen]);

    return (
        <>
            <div className="sticky top-0 z-10 flex h-16 w-full shrink-0 items-center justify-between border-b dark:border-gray-800 border-gray-200 dark:bg-gray-900 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
                <div className="mr-4 flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                    <button
                        onClick={toggleSidebar}
                        className={`${isSidebarOpen ? "hidden" : ""} md:hidden dark:bg-black bg-white border dark:border-gray-800 border-gray-200 p-2 rounded-lg shadow dark:text-gray-400 text-gray-600 dark:hover:bg-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                    <h2 className="truncate text-base font-semibold tracking-tight text-gray-900 dark:text-gray-100 capitalize sm:text-lg">
                        {chatTitle || "New chat"}
                    </h2>
                    {isChatSaved ? (
                        <span className="shrink-0 rounded-full dark:bg-emerald-900 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/80 sm:text-xs">
                            Saved
                        </span>
                    ) : (
                        <span className="inline-flex items-center shrink-0 rounded-full border border-dashed px-2.5 py-0.5 text-[11px] font-semibold tracking-wide transition-colors bg-slate-50 text-slate-600 border-slate-300 dark:bg-slate-800/50 dark:text-slate-400 dark:border-slate-700 sm:text-xs">
                            Temporary
                        </span>
                    )}
                </div>
                <div className="flex shrink-0 items-center gap-2">

                    {!isChatSaved && response.length > 0 && (
                        <button
                            onClick={handleSaveConvo}
                            className="flex cursor-pointer items-center gap-1.5 rounded-full dark:bg-indigo-500 bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 dark:hover:bg-indigo-400 hover:shadow active:scale-95 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                            </svg>
                            <span className="hidden sm:block">Save Chat</span>
                            <span className="block sm:hidden">Save</span>
                        </button>
                    )}
                    <button
                        onClick={handleThemeChange}
                        className="p-2 rounded-lg dark:bg-gray-800 bg-gray-100 dark:border-gray-700 border border-gray-200 dark:text-yellow-400 text-gray-600 dark:hover:bg-gray-700 hover:bg-gray-200 transition-colors focus:outline-none "
                        title={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
                    >
                        {themeMode === 'dark' ? (
                            <Sun className="h-5 w-5" />
                        ) : (
                            <Moon className="h-5 w-5" />
                        )}
                    </button>
                </div>
            </div>
        </>
    );
});

export default Header