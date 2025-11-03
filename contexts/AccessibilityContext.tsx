"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface AccessibilitySettings {
  // Color perception
  colorBlindnessType: "none" | "protanopia" | "deuteranopia" | "tritanopia";
  contrastLevel: "standard" | "high" | "very-high";

  // Reading comfort
  fontType: "default" | "dyslexic" | "arial" | "times";
  letterSpacing: "normal" | "wide" | "extra-wide";
  motionReduction: boolean;
  textToSpeech: boolean;

  // UI preferences
  buttonSize: "standard" | "large" | "extra-large";
  textSize: "standard" | "large" | "extra-large";
  animationsEnabled: boolean;

  // Questionnaire completion
  hasCompletedQuestionnaire: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSettings: (newSettings: Partial<AccessibilitySettings>) => void;
  hasCompletedQuestionnaire: boolean;
  resetSettings: () => void;
}

const defaultSettings: AccessibilitySettings = {
  colorBlindnessType: "none",
  contrastLevel: "standard",
  fontType: "default",
  letterSpacing: "normal",
  motionReduction: false,
  textToSpeech: false,
  buttonSize: "standard",
  textSize: "standard",
  animationsEnabled: true,
  hasCompletedQuestionnaire: false,
};

const AccessibilityContext = createContext<
  AccessibilityContextType | undefined
>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] =
    useState<AccessibilitySettings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load settings from localStorage
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("accessibilitySettings");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setSettings({ ...defaultSettings, ...parsed });
        } catch (e) {
          console.error("Error loading accessibility settings:", e);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    // Apply settings to document
    if (!isLoaded) return;

    const root = document.documentElement;

    // Font settings
    root.classList.remove("font-opendyslexic", "font-arial", "font-times");
    if (settings.fontType === "dyslexic") {
      root.classList.add("font-opendyslexic");
    } else if (settings.fontType === "arial") {
      root.classList.add("font-arial");
    } else if (settings.fontType === "times") {
      root.classList.add("font-times");
    }

    // Letter spacing
    if (settings.letterSpacing === "wide") {
      root.style.letterSpacing = "0.1em";
    } else if (settings.letterSpacing === "extra-wide") {
      root.style.letterSpacing = "0.15em";
    } else {
      root.style.letterSpacing = "normal";
    }

    // Contrast
    root.classList.remove("high-contrast", "very-high-contrast");
    if (settings.contrastLevel === "high") {
      root.classList.add("high-contrast");
    } else if (settings.contrastLevel === "very-high") {
      root.classList.add("very-high-contrast");
    }

    // Motion reduction
    if (settings.motionReduction || !settings.animationsEnabled) {
      root.style.setProperty("--motion-reduction", "1");
    } else {
      root.style.removeProperty("--motion-reduction");
    }

    // Text size
    if (settings.textSize === "large") {
      root.style.fontSize = "18px";
    } else if (settings.textSize === "extra-large") {
      root.style.fontSize = "20px";
    } else {
      root.style.fontSize = "16px";
    }

    // Color blindness simulation (would need more complex implementation)
    // For now, we'll use CSS filters as a basic approach
    if (settings.colorBlindnessType === "protanopia") {
      root.style.filter = "url(#protanopia)";
    } else if (settings.colorBlindnessType === "deuteranopia") {
      root.style.filter = "url(#deuteranopia)";
    } else if (settings.colorBlindnessType === "tritanopia") {
      root.style.filter = "url(#tritanopia)";
    } else {
      root.style.filter = "none";
    }
  }, [settings, isLoaded]);

  const updateSettings = (newSettings: Partial<AccessibilitySettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      // Save to localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("accessibilitySettings", JSON.stringify(updated));
      }
      return updated;
    });
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessibilitySettings");
    }
  };

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        updateSettings,
        hasCompletedQuestionnaire: settings.hasCompletedQuestionnaire,
        resetSettings,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error(
      "useAccessibility must be used within an AccessibilityProvider"
    );
  }
  return context;
}
