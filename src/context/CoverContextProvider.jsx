import { createContext, useState } from "react";

export const CoverContext = createContext();

export const CoverProvider = ({ children }) => {

    const [showCover, setShowCover] = useState(true);

    const handleCoverAnimationComplete = () => {
      setShowCover(false);
    };

    return (
        <CoverContext.Provider value={{ showCover, handleCoverAnimationComplete }}>
            {children}
        </CoverContext.Provider>
    )
}