import { useState } from "react";

const ToggleButton = () => {
  const root = document.documentElement;
  const [toggle, setToggle] = useState<boolean>(
    root.classList.contains("dark")
  );
  const ontoggleDark = () => {
    root.classList.toggle("dark");
    setToggle(root.classList.contains("dark"));
    
  };
  return (
    <div
      className="cursor-pointer relative flex items-center gap-2"
      onClick={ontoggleDark}
    >
      <p className="hidden sm:block">Toggle To Change drakmode</p>
      <div className="relative">
        <span
          className={`${
            toggle ? "bg-indigo-500" : "border-indigo-500"
          } duration-300 w-8 h-4 rounded-lg border block`}
        ></span>
        <span
          className={`${
            toggle ? "bg-indigo-700 left-[18px]" : "bg-indigo-400 left-[2px]"
          } w-3 h-3 duration-300 dark:bg-white block rounded-full absolute bottom-[2px]`}
        ></span>
      </div>
    </div>
  );
};

export default ToggleButton;
