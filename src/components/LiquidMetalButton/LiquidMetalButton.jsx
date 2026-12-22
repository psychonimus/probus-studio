import { useEffect, useRef, useState } from "react";
import {
  liquidMetalFragmentShader,
  ShaderMount,
} from "@paper-design/shaders";
import { Sparkles } from "lucide-react";

import "./LiquidMetalButton.css";

const LiquidMetalButton = ({
  label = "Get Started",
  onClick,
  viewMode = "text",
  icon = <Sparkles size={16} />,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) => {
  const [ripples, setRipples] = useState([]);

  const shaderRef = useRef(null);
  const shaderMount = useRef(null);
  const buttonRef = useRef(null);
  const rippleId = useRef(0);
  const isHovered = useRef(false);
  const speedTimeout = useRef(null);
  const reducedMotion = useRef(false);

  // Initialize liquid metal shader
  useEffect(() => {
    if (!shaderRef.current) return;

    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    try {
      shaderMount.current = new ShaderMount(
        shaderRef.current,
        liquidMetalFragmentShader,
        {
          u_repetition: 4,
          u_softness: 0.5,
          u_shiftRed: 0.3,
          u_shiftBlue: 0.3,
          u_distortion: 0,
          u_contour: 0,
          u_angle: 45,
          u_scale: 8,
          u_shape: 1,
          u_offsetX: 0.1,
          u_offsetY: -0.1,
          u_colorBack: [0, 0, 0, 0],
          u_colorTint: [1, 1, 1, 1],
          u_isImage: false,
          u_rotation: 0,
          u_originX: 0.5,
          u_originY: 0.5,
          u_worldWidth: 0,
          u_worldHeight: 0,
          u_fit: 1,
        },
        undefined,
        reducedMotion.current ? 0 : 0.6
      );
    } catch (error) {
      console.error("Failed to initialize shader:", error);
    }

    return () => {
      clearTimeout(speedTimeout.current);

      if (shaderMount.current) {
        if (typeof shaderMount.current.dispose === "function") {
          shaderMount.current.dispose();
        } else {
          shaderMount.current.destroy?.();
        }

        shaderMount.current = null;
      }
    };
  }, []);

  // Update shader animation speed
  const setShaderSpeed = (speed) => {
    if (!reducedMotion.current) {
      shaderMount.current?.setSpeed?.(speed);
    }
  };

  // Mouse enter
  const handleMouseEnter = () => {
    if (disabled) return;

    isHovered.current = true;
    setShaderSpeed(1);
  };

  // Mouse leave
  const handleMouseLeave = () => {
    isHovered.current = false;
    setShaderSpeed(0.6);
  };

  // Click animation
  const handleClick = (event) => {
    if (disabled) return;

    setShaderSpeed(2.4);

    clearTimeout(speedTimeout.current);

    speedTimeout.current = setTimeout(() => {
      setShaderSpeed(isHovered.current ? 1 : 0.6);
    }, 300);

    // Create ripple at clicked position
    if (buttonRef.current && !reducedMotion.current) {
      const rect = buttonRef.current.getBoundingClientRect();

      const ripple = {
        x:
          event.detail === 0
            ? rect.width / 2
            : event.clientX - rect.left,

        y:
          event.detail === 0
            ? rect.height / 2
            : event.clientY - rect.top,

        id: rippleId.current++,
      };

      setRipples((previous) => [...previous, ripple]);
    }

    onClick?.(event);
  };

  // Remove ripple after animation
  const removeRipple = (id) => {
    setRipples((previous) =>
      previous.filter((ripple) => ripple.id !== id)
    );
  };

  return (
    <button
      {...props}
      ref={buttonRef}
      type={type}
      disabled={disabled}
      aria-label={label}
      className={`
        liquid-metal-button
        ${viewMode === "icon" ? "liquid-metal-icon" : ""}
        ${className}
      `.trim()}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Animated metallic background */}
      <span className="liquid-metal-background">
        <span
          ref={shaderRef}
          className="liquid-metal-shader"
          aria-hidden="true"
        />
      </span>

      {/* Dark inner surface */}
      <span
        className="liquid-metal-surface"
        aria-hidden="true"
      />

      {/* Button content */}
      <span className="liquid-metal-content">
        {viewMode === "icon" ? (
          <span className="liquid-metal-button-icon">
            {icon}
          </span>
        ) : (
          <span className="liquid-metal-label">
            {label}
          </span>
        )}
      </span>

      {/* Click ripples */}
      <span className="liquid-metal-ripple-container">
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="liquid-metal-ripple"
            style={{
              "--ripple-x": `${ripple.x}px`,
              "--ripple-y": `${ripple.y}px`,
            }}
            onAnimationEnd={() => removeRipple(ripple.id)}
          />
        ))}
      </span>
    </button>
  );
};

export default LiquidMetalButton;





{/* <div className="button-demo">

      Default button
      <LiquidMetalButton />

      Custom label
      <LiquidMetalButton label="Explore Now" />

      Button with click event
      <LiquidMetalButton
        label="Get Started"
        onClick={() => alert("Button clicked!")}
      />

      Default icon button
      <LiquidMetalButton
        viewMode="icon"
        label="Sparkles"
      />

      Custom icon button
      <LiquidMetalButton
        viewMode="icon"
        icon={<ArrowRight size={18} />}
        label="Continue"
        onClick={() => console.log("Next")}
      />

      <LiquidMetalButton
        viewMode="icon"
        icon={<Download size={18} />}
        label="Download"
      />

      <LiquidMetalButton
        viewMode="icon"
        icon={<Plus size={18} />}
        label="Add item"
      />

      Disabled button 
      <LiquidMetalButton
        label="Unavailable"
        disabled
      />

    </div> */}