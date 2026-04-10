import { Sparkles, TriangleAlert } from 'lucide-react'
import { useCallback, memo } from 'react'
import toast from 'react-hot-toast'
import { Tooltip } from 'react-tooltip'

const Ask = ({ query, setQuery, handleGenerateClick, handleKeyDown, loading, setModel, response }) => {

    const models = [
        { label: "GPT-4", value: 'openai/gpt-oss-120b:free', isActive: true },
        { label: "Nemotron 3", value: 'nvidia/nemotron-3-super-120b-a12b:free', isActive: true },
        { label: "openrouter", value: 'openrouter/free', isActive: true },
        { label: "Liquid thinking", value: 'liquid/lfm-2.5-1.2b-thinking:free', isActive: true },
        { label: "Liquid instruct", value: 'liquid/lfm-2.5-1.2b-instruct:free', isActive: true },
    ]
    // console.log(isChatSaved)
    const handleChange = useCallback((e) => {
        if (!response.length <= 0) {
            toast("Changing model in middle of conversation is not advisable", {
                duration: 3000,
                position: "top-center",
                style: {
                    border: '1px solid #eb9234',
                    color: '#713200',
                    backgroundColor: "oklch(96.2% 0.059 95.617)"
                },
                icon: <TriangleAlert className='text-amber-500' size={35} />
            })
        }

        setModel(e.target.value)
    }, [response, setModel])
    return (
        <>
            <div className="sticky bottom-0 z-10 w-full shrink-0 border-t border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 p-3 backdrop-blur-xl">
                <div className="mx-auto max-w-4xl">
                    <div className="relative flex flex-col gap-4 rounded-3xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-2 shadow-lg dark:shadow-gray-900/50 transition-shadow focus-within:shadow-xl focus-within:ring-1 focus-within:ring-blue-500/20">
                        <div className="flex items-center gap-2 px-2 pt-1">
                            <Tooltip id="my-tooltip" />

                            <div
                                data-tooltip-id="my-tooltip" data-tooltip-html="Changing model in middle of <br/> conversation is not advisable"
                                className="flex items-center gap-2 rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1.5 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800">
                                <label htmlFor="model" className="text-xs text-slate-600 dark:text-slate-300 font-semibold">Model</label>
                                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                <select
                                    id="model"
                                    className="bg-gray-100 dark:bg-gray-800 text-xs font-semibold text-gray-600 dark:text-gray-100 outline-none cursor-pointer rounded px-1 py-0.5"
                                    onChange={handleChange}
                                >
                                    {models.map((model) => (
                                        <option
                                            key={model.value}
                                            value={model.value}
                                            hidden={!model.isActive}
                                            className="  text-gray-900 dark:text-gray-100 p-3 rounded-2xl"
                                        >
                                            {model.label}
                                        </option>

                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                            <textarea
                                rows={1}
                                autoCorrect="on"
                                placeholder="Ask me anything..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={loading}
                                className="min-h-14 w-full max-h-48 resize-none overflow-y-auto bg-transparent px-4 py-3 text-base text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 outline-none sm:text-sm"
                            />
                            <div className="flex justify-end p-1 sm:p-0">
                                <button
                                    onClick={handleGenerateClick}
                                    disabled={loading || !query.trim()}
                                    className="group flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 font-semibold text-white transition-all hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300 dark:disabled:bg-gray-800 dark:disabled:text-gray-500 sm:w-auto"
                                >
                                    {loading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                            <span className="text-sm">Thinking...</span>
                                        </div>
                                    ) : (
                                        <>
                                            <span className="text-sm">Send</span>
                                            <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default memo(Ask);