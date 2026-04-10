import React, { useState, useCallback, memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy } from "lucide-react";


const MarkdownRenderer = memo(({ children }) => {
    const [copied, setCopied] = useState(null);
    // console.log(children)
    const handleCopy = useCallback((code) => {
        navigator.clipboard.writeText(code);
        setCopied(code);

        setTimeout(() => setCopied(null), 2000);
    }, []);

    return (
        <div className="w-full text-sm leading-relaxed text-gray-900 dark:text-gray-100">
            {/* <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                    table: ({ node, ...props }) => (
                        <table className="markdown-table" {...props} />
                    ),
                    code({ inline, className, children }) {
                        const match = /language-(\w+)/.exec(className || "");
                        const language = match ? match[1] : "";

                        const codeString = String(
                            Array.isArray(children)
                                ? children.join("")
                                : children
                        ).replace(/\n$/, "");

                        const isCopied = copied === codeString;

                        if (!inline) {
                            // min code length
                            if (codeString.trim().length <= 40) {
                                return (
                                    <code className="bg-gray-200 px-1.5 py-0.5 rounded text-red-600 text-xs font-mono">
                                        {codeString}
                                    </code>
                                );
                            }
                            return (
                                <div className=" rounded-xl overflow-hidden  border-[#2d2d2d]  shadow-lg">


                                    <div className="flex items-center justify-between px-4 py-2 bg-slate-900  ">
                                        <span className="text-xs text-gray-400 lowercase">
                                            {language}
                                        </span>

                                        <button
                                            onClick={() => handleCopy(codeString)}
                                            className="group flex items-center gap-1 px-2 py-1 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200" >
                                            {isCopied ? (
                                                <>
                                                    <Check
                                                        size={14}
                                                        className="text-green-400 transition-all duration-200"
                                                    />
                                                    <span className="text-green-400 text-xs">Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy
                                                        size={14}
                                                        className="opacity-70 group-hover:opacity-100 transition"
                                                    />
                                                    <span className="text-xs opacity-70 group-hover:opacity-100">
                                                        Copy
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    </div>


                                    <SyntaxHighlighter
                                        language={language}
                                        style={vscDarkPlus}
                                        showLineNumbers
                                        wrapLongLines
                                        PreTag="di"
                                        customStyle={{
                                            margin: 0,
                                            background: "#1e1e1e",
                                            padding: "16px",
                                            fontSize: "13px",
                                            width: "100%",
                                            display: "block",
                                        }}
                                    >
                                        {codeString}
                                    </SyntaxHighlighter>
                                </div>
                            );
                        }

                        return (
                            <code className=" bg-gray-200  px-2 py-1 rounded text-red-600  text-sm">
                                {children}
                            </code>
                        );
                    },


                }}
            > */}
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeRaw]}
                components={{
                    table: ({ node, ...props }) => (
                        <table className="markdown-table" {...props} />
                    ),
                    p({ children }) {
                        return <>{children}</>;
                    },
                    ul: ({ children }) => (
                        <ul className="list-disc pl-5 space-y-1">{children}</ul>
                    ),

                    ol: ({ children }) => (
                        <ol className="list-decimal pl-5 space-y-1">{children}</ol>
                    ),

                    li: ({ children }) => (
                        <li className="leading-relaxed">{children}</li>
                    ),
                    code({ inline, className, children }) {
                        const match = /language-(\w+)/.exec(className || "");
                        const language = match ? match[1] : "";

                        const codeString = String(
                            Array.isArray(children) ? children.join("") : children
                        ).replace(/\n$/, "");

                        if (!inline && codeString.trim().length <= 40) {
                            return (
                                <span className="bg-gray-200 dark:bg-gray-800 px-1.5 py-0.5 rounded text-red-600 dark:text-red-400 text-xs font-mono">
                                    {codeString}
                                </span>
                            );
                        }
                        const isCopied = copied === codeString;
                        if (!inline) {
                            if (codeString.trim().length <= 40) {
                                return (
                                    <code className="bg-gray-200 dark:bg-gray-800 px-1.5 py-0.5 rounded text-red-600 dark:text-red-400 text-xs font-mono">
                                        {codeString}
                                    </code>
                                );
                            }
                            return (
                                <div className="rounded-xl overflow-hidden border-[#2d2d2d] shadow-lg">
                                    <div className="flex items-center justify-between px-4 py-2 bg-slate-900  ">
                                        <span className="text-xs text-gray-400 lowercase">
                                            {language}
                                        </span>

                                        <button
                                            onClick={() => handleCopy(codeString)}
                                            className="group flex items-center gap-1 px-2 py-1 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200" >
                                            {isCopied ? (
                                                <>
                                                    <Check
                                                        size={14}
                                                        className="text-green-400 transition-all duration-200"
                                                    />
                                                    <span className="text-green-400 text-xs">Copied</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy
                                                        size={14}
                                                        className="opacity-70 group-hover:opacity-100 transition"
                                                    />
                                                    <span className="text-xs opacity-70 group-hover:opacity-100">
                                                        Copy
                                                    </span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                    <SyntaxHighlighter
                                        language={language}
                                        style={vscDarkPlus}
                                        showLineNumbers
                                        wrapLongLines
                                        PreTag="div"
                                        customStyle={{
                                            margin: 0,
                                            background: "#1e1e1e",
                                            padding: "16px",
                                            fontSize: "13px",
                                        }}
                                    >
                                        {codeString}
                                    </SyntaxHighlighter>
                                </div>
                            );
                        }

                        return (
                            <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded text-red-600 dark:text-red-400 text-sm">
                                {children}
                            </code>
                        );
                    },
                }}
            >
                {children}
            </ReactMarkdown>

        </div>
    );
});





// const MarkdownRenderer = memo(({ children }) => {
//     const [copied, setCopied] = useState(null);

//     const handleCopy = useCallback((code) => {
//         navigator.clipboard.writeText(code);
//         setCopied(code);

//         setTimeout(() => setCopied(null), 2000);
//     }, []);

//     return (
//         <div className="w-full text-sm leading-relaxed text-gray-900">
//             {/* <ReactMarkdown
//                 remarkPlugins={[remarkGfm]}
//                 rehypePlugins={[rehypeRaw]}
//                 components={{
//                     table: ({ node, ...props }) => (
//                         <table className="markdown-table" {...props} />
//                     ),
//                     code({ inline, className, children }) {
//                         const match = /language-(\w+)/.exec(className || "");
//                         const language = match ? match[1] : "";

//                         const codeString = String(
//                             Array.isArray(children)
//                                 ? children.join("")
//                                 : children
//                         ).replace(/\n$/, "");

//                         const isCopied = copied === codeString;

//                         if (!inline) {
//                             // min code length
//                             if (codeString.trim().length <= 40) {
//                                 return (
//                                     <code className="bg-gray-200 px-1.5 py-0.5 rounded text-red-600 text-xs font-mono">
//                                         {codeString}
//                                     </code>
//                                 );
//                             }
//                             return (
//                                 <div className=" rounded-xl overflow-hidden  border-[#2d2d2d]  shadow-lg">


//                                     <div className="flex items-center justify-between px-4 py-2 bg-slate-900  ">
//                                         <span className="text-xs text-gray-400 lowercase">
//                                             {language}
//                                         </span>

//                                         <button
//                                             onClick={() => handleCopy(codeString)}
//                                             className="group flex items-center gap-1 px-2 py-1 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200" >
//                                             {isCopied ? (
//                                                 <>
//                                                     <Check
//                                                         size={14}
//                                                         className="text-green-400 transition-all duration-200"
//                                                     />
//                                                     <span className="text-green-400 text-xs">Copied</span>
//                                                 </>
//                                             ) : (
//                                                 <>
//                                                     <Copy
//                                                         size={14}
//                                                         className="opacity-70 group-hover:opacity-100 transition"
//                                                     />
//                                                     <span className="text-xs opacity-70 group-hover:opacity-100">
//                                                         Copy
//                                                     </span>
//                                                 </>
//                                             )}
//                                         </button>
//                                     </div>


//                                     <SyntaxHighlighter
//                                         language={language}
//                                         style={vscDarkPlus}
//                                         showLineNumbers
//                                         wrapLongLines
//                                         PreTag="di"
//                                         customStyle={{
//                                             margin: 0,
//                                             background: "#1e1e1e",
//                                             padding: "16px",
//                                             fontSize: "13px",
//                                             width: "100%",
//                                             display: "block",
//                                         }}
//                                     >
//                                         {codeString}
//                                     </SyntaxHighlighter>
//                                 </div>
//                             );
//                         }

//                         return (
//                             <code className=" bg-gray-200  px-2 py-1 rounded text-red-600  text-sm">
//                                 {children}
//                             </code>
//                         );
//                     },


//                 }}
//             > */}
//             <ReactMarkdown
//                 remarkPlugins={[remarkGfm]}
//                 rehypePlugins={[rehypeRaw]}
//                 components={{
//                     p({ children }) {
//                         return <>{children}</>;
//                     },

//                     code({ inline, className, children }) {
//                         const match = /language-(\w+)/.exec(className || "");
//                         const language = match ? match[1] : "";

//                         const codeString = String(
//                             Array.isArray(children) ? children.join("") : children
//                         ).replace(/\n$/, "");

//                         if (!inline && codeString.trim().length <= 40) {
//                             return (
//                                 <span className="bg-gray-200 px-1.5 py-0.5 rounded text-red-600 text-xs font-mono">
//                                     {codeString}
//                                 </span>
//                             );
//                         }
//                         const isCopied = copied === codeString;
//                         if (!inline) {
//                             if (codeString.trim().length <= 40) {
//                                 return (
//                                     <code className="bg-gray-200 px-1.5 py-0.5 rounded text-red-600 text-xs font-mono">
//                                         {codeString}
//                                     </code>
//                                 );
//                             }
//                             return (
//                                 <div className="rounded-xl overflow-hidden border-[#2d2d2d] shadow-lg">
//                                     <div className="flex items-center justify-between px-4 py-2 bg-slate-900  ">
//                                         <span className="text-xs text-gray-400 lowercase">
//                                             {language}
//                                         </span>

//                                         <button
//                                             onClick={() => handleCopy(codeString)}
//                                             className="group flex items-center gap-1 px-2 py-1 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200" >
//                                             {isCopied ? (
//                                                 <>
//                                                     <Check
//                                                         size={14}
//                                                         className="text-green-400 transition-all duration-200"
//                                                     />
//                                                     <span className="text-green-400 text-xs">Copied</span>
//                                                 </>
//                                             ) : (
//                                                 <>
//                                                     <Copy
//                                                         size={14}
//                                                         className="opacity-70 group-hover:opacity-100 transition"
//                                                     />
//                                                     <span className="text-xs opacity-70 group-hover:opacity-100">
//                                                         Copy
//                                                     </span>
//                                                 </>
//                                             )}
//                                         </button>
//                                     </div>
//                                     <SyntaxHighlighter
//                                         language={language}
//                                         style={vscDarkPlus}
//                                         showLineNumbers
//                                         wrapLongLines
//                                         PreTag="div"
//                                         customStyle={{
//                                             margin: 0,
//                                             background: "#1e1e1e",
//                                             padding: "16px",
//                                             fontSize: "13px",
//                                         }}
//                                     >
//                                         {codeString}
//                                     </SyntaxHighlighter>
//                                 </div>
//                             );
//                         }

//                         return (
//                             <code className="bg-gray-200 px-2 py-1 rounded text-red-600 text-sm">
//                                 {children}
//                             </code>
//                         );
//                     },
//                 }}
//             >
//                 {children}
//             </ReactMarkdown>

//         </div>
//     );
// });
export default MarkdownRenderer;