"use client";

import { useState, useMemo, useEffect } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useStudent } from "@/contexts/StudentContext";
import { useRouter } from "next/navigation";
import TextToSpeechButton from "./TextToSpeechButton";

export default function DashboardContent() {
  const { settings, updateSettings } = useAccessibility();
  const { profile, updateProfile } = useStudent();
  const router = useRouter();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    studentId: "",
  });

  // Update edit form when profile loads
  useEffect(() => {
    if (profile) {
      setEditForm({
        name: profile.name || "",
        email: profile.email || "",
        studentId: profile.studentId || "",
      });
    }
  }, [profile]);

  const handleEditPreferences = () => {
    updateSettings({ hasCompletedQuestionnaire: false });
    router.push("/");
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setShowProfileDropdown(false);
  };

  const handleSaveProfile = () => {
    updateProfile(editForm);
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    if (profile) {
      setEditForm({
        name: profile.name || "",
        email: profile.email || "",
        studentId: profile.studentId || "",
      });
    }
    setIsEditingProfile(false);
  };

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

  const subjects = useMemo(() => {
    if (!profile) return [];

    return [
      {
        id: "physics",
        title: "Physics",
        icon: "🧪",
        path: "/subjects/physics",
        progress: profile.progress?.Physics?.overallProgress || 0,
        color: "blue",
      },
      {
        id: "chemistry",
        title: "Chemistry",
        icon: "⚗️",
        path: "/subjects/chemistry",
        progress: profile.progress?.Chemistry?.overallProgress || 0,
        color: "green",
      },
      {
        id: "biology",
        title: "Biology",
        icon: "🧬",
        path: "/subjects/biology",
        progress: profile.progress?.Biology?.overallProgress || 0,
        color: "purple",
      },
      {
        id: "mathematics",
        title: "Mathematics",
        icon: "📐",
        path: "/subjects/mathematics",
        progress: profile.progress?.Mathematics?.overallProgress || 0,
        color: "blue",
      },
      {
        id: "english",
        title: "English",
        icon: "📚",
        path: "/subjects/english",
        progress: profile.progress?.English?.overallProgress || 0,
        color: "orange",
      },
      {
        id: "history",
        title: "History",
        icon: "🏛️",
        path: "/subjects/history",
        progress: profile.progress?.History?.overallProgress || 0,
        color: "red",
      },
    ];
  }, [profile]);

  const getColorClasses = (color: string) => {
    const isColorblind = settings.colorBlindnessType !== "none";
    const highContrast = settings.contrastLevel === "very-high";

    const colorMap: Record<
      string,
      { bg: string; text: string; border: string; hoverBg: string }
    > = {
      blue: {
        bg: highContrast ? "bg-blue-900" : "bg-blue-50",
        text: highContrast ? "text-white" : "text-blue-900",
        border: isColorblind
          ? "border-blue-700 border-dashed border-4"
          : "border-blue-500 border-2",
        hoverBg: "hover:bg-blue-100",
      },
      green: {
        bg: highContrast ? "bg-green-900" : "bg-green-50",
        text: highContrast ? "text-white" : "text-green-900",
        border: isColorblind
          ? "border-green-700 border-dashed border-4"
          : "border-green-500 border-2",
        hoverBg: "hover:bg-green-100",
      },
      purple: {
        bg: highContrast ? "bg-purple-900" : "bg-purple-50",
        text: highContrast ? "text-white" : "text-purple-900",
        border: isColorblind
          ? "border-purple-700 border-dotted border-4"
          : "border-purple-500 border-2",
        hoverBg: "hover:bg-purple-100",
      },
      orange: {
        bg: highContrast ? "bg-orange-900" : "bg-orange-50",
        text: highContrast ? "text-white" : "text-orange-900",
        border: isColorblind
          ? "border-orange-700 border-dotted border-4"
          : "border-orange-500 border-2",
        hoverBg: "hover:bg-orange-100",
      },
      red: {
        bg: highContrast ? "bg-red-900" : "bg-red-50",
        text: highContrast ? "text-white" : "text-red-900",
        border: isColorblind
          ? "border-red-700 border-dashed border-4"
          : "border-red-500 border-2",
        hoverBg: "hover:bg-red-100",
      },
    };
    return colorMap[color] || colorMap.blue;
  };

  if (!profile) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Header with Profile */}
      <nav
        className="bg-white shadow-md"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Accessible LMS
              </h1>
            </div>
            <div className="flex items-center gap-4 relative">
              {/* Profile Section */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                  aria-label="View profile"
                  aria-expanded={showProfileDropdown}
                >
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="font-medium text-gray-900">
                      {profile.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {profile.studentId}
                    </div>
                  </div>
                </button>

                {/* Profile Dropdown */}
                {showProfileDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <div className="font-medium text-gray-900">
                        {profile.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {profile.email}
                      </div>
                      <div className="text-sm text-gray-600">
                        ID: {profile.studentId}
                      </div>
                    </div>
                    <button
                      onClick={handleEditProfile}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100"
                      aria-label="Edit profile"
                    >
                      Edit Profile
                    </button>
                    <button
                      onClick={handleEditPreferences}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:bg-gray-100"
                      aria-label="Edit accessibility preferences"
                    >
                      Accessibility Settings
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Edit Modal */}
      {isEditingProfile && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
        >
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
            <h2
              id="edit-profile-title"
              className="text-2xl font-semibold text-gray-900 mb-4"
            >
              Edit Profile
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="edit-name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Full Name
                </label>
                <input
                  id="edit-name"
                  type="text"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-required="true"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-required="true"
                />
              </div>
              <div>
                <label
                  htmlFor="edit-student-id"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Student ID
                </label>
                <input
                  id="edit-student-id"
                  type="text"
                  value={editForm.studentId}
                  onChange={(e) =>
                    setEditForm({ ...editForm, studentId: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-required="true"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleSaveProfile}
                  className={`flex-1 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${getButtonSizeClass()}`}
                  aria-label="Save profile changes"
                >
                  Save Changes
                </button>
                <button
                  onClick={handleCancelEdit}
                  className={`flex-1 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors ${getButtonSizeClass()}`}
                  aria-label="Cancel editing profile"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <section className="mb-8" aria-labelledby="welcome-heading">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h2
                id="welcome-heading"
                className="text-3xl font-bold text-gray-900 mb-2"
              >
                Welcome back, {profile.name}!
              </h2>
              <p className="text-gray-600">
                Continue your learning journey with your personalized subjects.
              </p>
            </div>
            {settings.textToSpeech && (
              <TextToSpeechButton
                text={`Welcome back, ${profile.name}. Continue your learning journey with your personalized subjects.`}
                label="Read welcome message"
                className="mt-2"
              />
            )}
          </div>
        </section>

        {/* Subject Modules Section */}
        <section className="mb-8" aria-labelledby="subjects-heading">
          <h2
            id="subjects-heading"
            className="text-2xl font-semibold text-gray-900 mb-6"
          >
            My Subjects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => {
              const colors = getColorClasses(subject.color);
              return (
                <article
                  key={subject.id}
                  className={`${colors.bg} ${colors.text} ${colors.border} rounded-lg p-6 shadow-md transition-all ${colors.hoverBg} cursor-pointer`}
                  role="article"
                  aria-labelledby={`subject-title-${subject.id}`}
                  onClick={() => router.push(subject.path)}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      router.push(subject.path);
                    }
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3
                      id={`subject-title-${subject.id}`}
                      className="text-2xl font-semibold flex items-center gap-2"
                    >
                      <span aria-hidden="true">{subject.icon}</span>
                      {subject.title}
                    </h3>
                    {settings.textToSpeech && (
                      <TextToSpeechButton
                        text={`${subject.title}. Progress: ${Math.round(
                          subject.progress
                        )} percent.`}
                        label={`Read ${subject.title} details`}
                        className="flex-shrink-0"
                      />
                    )}
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{Math.round(subject.progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-300 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${subject.progress}%` }}
                        role="progressbar"
                        aria-valuenow={Math.round(subject.progress)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${subject.title} progress: ${Math.round(
                          subject.progress
                        )}%`}
                      />
                    </div>
                  </div>
                  <button
                    className={`w-full bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors ${getButtonSizeClass()}`}
                    aria-label={`Open ${subject.title}`}
                  >
                    {subject.progress > 0
                      ? "Continue Learning"
                      : "Start Learning"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* Accessibility Info Banner */}
        {settings.textToSpeech && (
          <div
            className="mt-8 bg-blue-100 border-l-4 border-blue-500 p-4 rounded"
            role="status"
            aria-live="polite"
          >
            <p className="text-blue-800">
              <strong>Text-to-Speech Enabled:</strong> Your browser's
              text-to-speech features are available. Select any text to have it
              read aloud.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
