'use client';
import styles from "./HoriSelector.module.css"

interface HoriSelectorProps {
  style: {
    left: string;
    top: string;
    height: string;
    width: string;
  };
}

const HoriSelector = ({ style }: HoriSelectorProps) => {
  return (
    <div
      className={`absolute bg-white transition-all duration-600 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] rounded-t-[15px] mt-[10px] ${styles.fix_overflow}`}
      style={style}
    >
      <div className="absolute w-[25px] h-[25px] bg-white -left-[25px] bottom-[10px] before:content-[''] before:absolute before:w-[50px] before:h-[50px] before:rounded-[50%] before:bg-[#5161ce] before:bottom-0 before:left-[-25px]"></div>
      <div className="absolute w-[25px] h-[25px] bg-white -right-[25px] bottom-[10px] before:content-[''] before:absolute before:w-[50px] before:h-[50px] before:rounded-[50%] before:bg-[#5161ce] before:bottom-0 before:right-[-25px]"></div>
    </div>
  );
};

export default HoriSelector;