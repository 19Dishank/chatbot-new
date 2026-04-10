import { useContext } from "react";
import ChatBot from "./components/ChatBot";
import { ThemeContext } from "./context/ThemeContext";

const App = () => {
  const { themeMode } = useContext(ThemeContext)
  return (
    <>
      <div className={`${themeMode}`}>
        <ChatBot />

      </div>
      {/* <InfinityAnimation /> */}
    </>
  )
};

export default App;

