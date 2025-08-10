import { createContext, useContext } from "react";
import { useSideBarLogic } from "../hooks/userSidbar";

export const SideBarContext = createContext();

export const useSideBar = () => useContext(SideBarContext);

export const SideBarProvider = ({ children }) => {
  const sidebar = useSideBarLogic();

  return (
    <SideBarContext.Provider value={sidebar}>
      {children}
    </SideBarContext.Provider>
  );
};
