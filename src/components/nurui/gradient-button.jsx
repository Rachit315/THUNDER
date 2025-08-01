import { cn } from "../../lib/utils";
import React from "react";
import "./styles/gradient-button.css";
const GradientButton = ({
  borderWidth = 2,
  colors = [
    "#191970",
    "#000080",
    "#00008B",
    
    "#00FFFF",
    "#00FFFF",
    
    "#191970",
    "#000080",
    "#00008B",
  ],
  duration = 3000,
  borderRadius = 8,
  blur = 4,
  className,
  bgColor = "#000",
  text = " SignUp ",
}) => {
  const gradientStyle = {
    "--allColors": colors.join(", "),
    "--duration": `${duration}ms`,
    "--borderWidth": `${borderWidth}px`,
    "--borderRadius": `${borderRadius}px`,
    "--blur": `${blur}px`,
    "--bgColor": bgColor,
  };
  return (
    <div className="inline-block">
      <button
        style={gradientStyle}
        className={cn(
          "relative flex items-center justify-center min-w-28 min-h-10 overflow-hidden rainbow-btn before:absolute before:-inset-[200%] animate-rainbow",
          className,
        )}>
        <span className="text-white btn-content inline-flex w-full h-full items-center justify-center px-4 py-2">
          {text}
        </span>
      </button>
    </div>
  );
};
export default GradientButton;