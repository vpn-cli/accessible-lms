"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useStudent } from "@/contexts/StudentContext";
import TextToSpeechButton from "@/components/TextToSpeechButton";

export default function ChemistryPage() {
  const router = useRouter();
  const { hasCompletedQuestionnaire } = useAccessibility();
  const { settings } = useAccessibility();
  const { profile, updateSubjectProgress } = useStudent();

  useEffect(() => {
    if (!hasCompletedQuestionnaire) {
      router.push("/");
    }
  }, [hasCompletedQuestionnaire, router]);

  if (!hasCompletedQuestionnaire || !profile) {
    return null;
  }

  const chemistryProgress = profile.progress.Chemistry;
  const topics = [
    {
      id: "atomic",
      title: "Atomic Structure",
      description: "Atoms, electrons, and periodic trends",
      status: chemistryProgress.completedTopics.includes("Atomic Structure") ? "completed" : chemistryProgress.currentTopic === "Atomic Structure" ? "current" : "upcoming",
    },
    {
      id: "bonding",
      title: "Chemical Bonding",
      description: "Ionic, covalent, and metallic bonds",
      status: chemistryProgress.completedTopics.includes("Chemical Bonding") ? "completed" : chemistryProgress.currentTopic === "Chemical Bonding" ? "current" : "upcoming",
    },
    {
      id: "reactions",
      title: "Chemical Reactions",
      description: "Balancing equations and reaction types",
      status: chemistryProgress.completedTopics.includes("Chemical Reactions") ? "completed" : chemistryProgress.currentTopic === "Chemical Reactions" ? "current" : "upcoming",
    },
    {
      id: "acids",
      title: "Acids and Bases",
      description: "pH scale and acid-base reactions",
      status: chemistryProgress.completedTopics.includes("Acids and Bases") ? "completed" : chemistryProgress.currentTopic === "Acids and Bases" ? "current" : "upcoming",
    },
    {
      id: "organic",
      title: "Organic Chemistry",
      description: "Carbon compounds and functional groups",
      status: chemistryProgress.completedTopics.includes("Organic Chemistry") ? "completed" : chemistryProgress.currentTopic === "Organic Chemistry" ? "current" : "upcoming",
    },
  ];

  const getButtonSizeClass = () => {
    switch (settings.buttonSize) {
      case "large":
        return "min-h-[52px] px-8 py-4 text-lg";
      case "extra-large":
        return "min-h-[60px] px-10 py-5 text-xl";
      default:
        return "min-h-[44px] px-6 py-3";
    }
  };

  const handleCompleteTopic = (topicTitle: string) => {
    const completedTopics = [...chemistryProgress.completedTopics, topicTitle];
    const nextTopicIndex = topics.findIndex(t => t.title === topicTitle) + 1;
    const nextTopic = nextTopicIndex < topics.length ? topics[nextTopicIndex].title : "";
    
    updateSubjectProgress("Chemistry", {
      overallProgress: (completedTopics.length / topics.length) * 100,
      completedTopics,
      currentTopic: nextTopic,
    });
  };

  const getTopicCardClasses = (status: string) => {
    const baseClasses = "rounded-lg p-6 shadow-md transition-all";
    
    if (status === "completed") {
      return `${baseClasses} bg-green-50 border-green-500 border-2`;
    } else if (status === "current") {
      return `${baseClasses} bg-blue-50 border-blue-500 border-2 ring-2 ring-blue-300`;
    } else {
      return `${baseClasses} bg-gray-50 border-gray-300 border-2`;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header */}
      <nav className="bg-white shadow-md" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/dashboard")}
                className={`text-blue-600 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg px-4 py-2 ${getButtonSizeClass()}`}
                aria-label="Back to dashboard"
              >
                ← Back to Dashboard
              </button>
              <h1 className="text-2xl font-bold text-gray-900">
                ⚗️ Chemistry
              </h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Overview */}
        <section className="mb-8" aria-labelledby="progress-heading">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 id="progress-heading" className="text-2xl font-semibold text-gray-900 mb-2">
                  Your Progress
                </h2>
                <p className="text-gray-600">
                  Overall completion: {Math.round(chemistryProgress.overallProgress)}%
                </p>
              </div>
              {settings.textToSpeech && (
                <TextToSpeechButton
                  text={`Chemistry progress: ${Math.round(chemistryProgress.overallProgress)} percent complete. Current topic: ${chemistryProgress.currentTopic}.`}
                  label="Read progress information"
                />
              )}
            </div>
            <div className="w-full bg-gray-300 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                style={{ width: `${chemistryProgress.overallProgress}%` }}
                role="progressbar"
                aria-valuenow={Math.round(chemistryProgress.overallProgress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Chemistry progress: ${Math.round(chemistryProgress.overallProgress)}%`}
              />
            </div>
          </div>
        </section>

        {/* Topics Grid */}
        <section className="mb-8" aria-labelledby="topics-heading">
          <h2
            id="topics-heading"
            className="text-2xl font-semibold text-gray-900 mb-6"
          >
            Topics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => (
              <article
                key={topic.id}
                className={getTopicCardClasses(topic.status)}
                role="article"
                aria-labelledby={`topic-title-${topic.id}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3
                    id={`topic-title-${topic.id}`}
                    className="text-xl font-semibold text-gray-900"
                  >
                    {topic.title}
                  </h3>
                  {topic.status === "completed" && (
                    <span className="text-2xl" aria-label="Topic completed">
                      ✓
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-4">{topic.description}</p>
                {topic.status === "current" && (
                  <button
                    onClick={() => handleCompleteTopic(topic.title)}
                    className={`bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors w-full ${getButtonSizeClass()}`}
                    aria-label={`Complete ${topic.title}`}
                  >
                    Mark as Complete
                  </button>
                )}
                {topic.status === "upcoming" && (
                  <button
                    disabled
                    className={`bg-gray-300 text-gray-600 rounded-lg font-medium cursor-not-allowed w-full ${getButtonSizeClass()}`}
                    aria-label={`${topic.title} is not yet available`}
                  >
                    Coming Soon
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

