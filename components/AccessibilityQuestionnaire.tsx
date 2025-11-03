"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import type { AccessibilitySettings } from "@/contexts/AccessibilityContext";

export default function AccessibilityQuestionnaire() {
  const router = useRouter();
  const { updateSettings } = useAccessibility();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<AccessibilitySettings>>({});

  const steps = [
    {
      title: "Color Perception",
      description: "Help us adapt colors for better visibility",
      questions: [
        {
          id: "colorBlindnessType",
          label: "Do you have color blindness?",
          type: "radio",
          options: [
            { value: "none", label: "No" },
            { value: "protanopia", label: "Protanopia (red-green)" },
            { value: "deuteranopia", label: "Deuteranopia (red-green)" },
            { value: "tritanopia", label: "Tritanopia (blue-yellow)" },
          ],
        },
        {
          id: "contrastLevel",
          label: "What contrast level do you prefer?",
          type: "radio",
          options: [
            { value: "standard", label: "Standard" },
            { value: "high", label: "High contrast" },
            { value: "very-high", label: "Very high contrast" },
          ],
        },
      ],
    },
    {
      title: "Reading Comfort",
      description: "Customize text for better readability",
      questions: [
        {
          id: "fontType",
          label: "Which font do you prefer?",
          type: "radio",
          options: [
            { value: "default", label: "Default system font" },
            { value: "dyslexic", label: "Dyslexic-friendly font" },
            { value: "arial", label: "Arial" },
            { value: "times", label: "Times New Roman" },
          ],
        },
        {
          id: "letterSpacing",
          label: "Letter spacing preference",
          type: "radio",
          options: [
            { value: "normal", label: "Normal" },
            { value: "wide", label: "Wide" },
            { value: "extra-wide", label: "Extra wide" },
          ],
        },
        {
          id: "motionReduction",
          label: "Do you prefer reduced motion?",
          type: "checkbox",
        },
        {
          id: "textToSpeech",
          label: "Enable text-to-speech?",
          type: "checkbox",
        },
      ],
    },
    {
      title: "UI Preferences",
      description: "Adjust interface elements to your needs",
      questions: [
        {
          id: "buttonSize",
          label: "Button size preference",
          type: "radio",
          options: [
            { value: "standard", label: "Standard (44px minimum)" },
            { value: "large", label: "Large (52px)" },
            { value: "extra-large", label: "Extra large (60px)" },
          ],
        },
        {
          id: "textSize",
          label: "Text size preference",
          type: "radio",
          options: [
            { value: "standard", label: "Standard (16px)" },
            { value: "large", label: "Large (18px)" },
            { value: "extra-large", label: "Extra large (20px)" },
          ],
        },
        {
          id: "animationsEnabled",
          label: "Enable animations and transitions?",
          type: "checkbox",
          defaultChecked: true,
        },
      ],
    },
  ];

  const handleChange = (questionId: string, value: any) => {
    setFormData((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = () => {
    // Merge with defaults for any missing values
    const defaultSettings: Partial<AccessibilitySettings> = {
      colorBlindnessType: "none",
      contrastLevel: "standard",
      fontType: "default",
      letterSpacing: "normal",
      motionReduction: false,
      textToSpeech: false,
      buttonSize: "standard",
      textSize: "standard",
      animationsEnabled: true,
    };

    const finalSettings: Partial<AccessibilitySettings> = {
      ...defaultSettings,
      ...formData,
      hasCompletedQuestionnaire: true,
    };
    updateSettings(finalSettings);
    router.push("/dashboard");
  };

  const currentStepData = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Accessibility Preferences</h1>
        <p className="text-gray-600 mb-4">
          Let's customize your learning experience. Answer a few questions to
          get started.
        </p>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={currentStep + 1}
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-label={`Step ${currentStep + 1} of ${steps.length}`}
          />
        </div>
        <p className="text-sm text-gray-500">
          Step {currentStep + 1} of {steps.length}
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">{currentStepData.title}</h2>
        <p className="text-gray-600 mb-6">{currentStepData.description}</p>

        <div className="space-y-6">
          {currentStepData.questions.map((question) => (
            <fieldset key={question.id} className="border-0 p-0">
              <legend className="text-lg font-medium mb-3">
                {question.label}
              </legend>
              {question.type === "radio" && (
                <div
                  className="space-y-2"
                  role="radiogroup"
                  aria-labelledby={`${question.id}-label`}
                >
                  {question.options?.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-colors"
                    >
                      <input
                        type="radio"
                        name={question.id}
                        value={option.value}
                        checked={
                          formData[
                            question.id as keyof AccessibilitySettings
                          ] === option.value
                        }
                        onChange={(e) =>
                          handleChange(question.id, e.target.value)
                        }
                        className="w-5 h-5 text-blue-600 mr-3 focus:ring-2 focus:ring-blue-500"
                        aria-label={option.label}
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              )}
              {question.type === "checkbox" && (
                <label className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 hover:border-blue-300 transition-colors">
                  <input
                    type="checkbox"
                    checked={
                      formData[question.id as keyof AccessibilitySettings] ===
                        true ||
                      (formData[question.id as keyof AccessibilitySettings] ===
                        undefined &&
                        (question as any).defaultChecked === true)
                    }
                    onChange={(e) =>
                      handleChange(question.id, e.target.checked)
                    }
                    className="w-5 h-5 text-blue-600 mr-3 focus:ring-2 focus:ring-blue-500"
                    aria-label={question.label}
                  />
                  <span>{question.label}</span>
                </label>
              )}
            </fieldset>
          ))}
        </div>
      </div>

      <div className="flex justify-between gap-4">
        <button
          type="button"
          onClick={(e) => handleBack(e)}
          disabled={currentStep === 0}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors min-h-[44px]"
          aria-label="Go to previous step"
        >
          Back
        </button>
        <button
          type="button"
          onClick={(e) => handleNext(e)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors min-h-[44px]"
          aria-label={
            currentStep === steps.length - 1
              ? "Submit preferences"
              : "Go to next step"
          }
        >
          {currentStep === steps.length - 1 ? "Complete Setup" : "Next"}
        </button>
      </div>
    </div>
  );
}
