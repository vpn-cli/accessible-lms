"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  studentId: string;
  profilePicture?: string;
  enrolledSubjects: string[];
  progress: {
    [subject: string]: {
      overallProgress: number;
      completedTopics: string[];
      currentTopic: string;
    };
  };
}

interface StudentContextType {
  profile: StudentProfile | null;
  updateProfile: (profile: Partial<StudentProfile>) => void;
  updateSubjectProgress: (subject: string, progress: Partial<StudentProfile['progress'][string]>) => void;
}

const defaultProfile: StudentProfile = {
  id: "1",
  name: "Student",
  email: "student@example.com",
  studentId: "STU001",
  enrolledSubjects: ["Physics", "Chemistry", "Biology", "Mathematics", "English", "History"],
  progress: {
    Physics: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Mechanics",
    },
    Chemistry: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Atomic Structure",
    },
    Biology: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Cell Biology",
    },
    Mathematics: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Algebra",
    },
    English: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Grammar",
    },
    History: {
      overallProgress: 0,
      completedTopics: [],
      currentTopic: "Ancient History",
    },
  },
};

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load profile from localStorage
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("studentProfile");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setProfile(parsed);
        } catch (e) {
          console.error("Error loading student profile:", e);
          // Fallback to default if there's an error
          setProfile(defaultProfile);
        }
      } else {
        // No stored profile, use default
        setProfile(defaultProfile);
      }
      setIsLoaded(true);
    }
  }, []);

  const updateProfile = (updatedProfile: Partial<StudentProfile>) => {
    setProfile((prev) => {
      if (!prev) {
        const newProfile = { ...defaultProfile, ...updatedProfile };
        if (typeof window !== "undefined") {
          localStorage.setItem("studentProfile", JSON.stringify(newProfile));
        }
        return newProfile;
      }
      const mergedProfile = { ...prev, ...updatedProfile };
      if (typeof window !== "undefined") {
        localStorage.setItem("studentProfile", JSON.stringify(mergedProfile));
      }
      return mergedProfile;
    });
  };

  const updateSubjectProgress = (
    subject: string,
    progressUpdate: Partial<StudentProfile['progress'][string]>
  ) => {
    setProfile((prev) => {
      if (!prev) return prev;
      const updatedProgress = {
        ...prev.progress,
        [subject]: {
          ...prev.progress[subject],
          ...progressUpdate,
        },
      };
      const updatedProfile = {
        ...prev,
        progress: updatedProgress,
      };
      if (typeof window !== "undefined") {
        localStorage.setItem("studentProfile", JSON.stringify(updatedProfile));
      }
      return updatedProfile;
    });
  };

  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  return (
    <StudentContext.Provider
      value={{
        profile,
        updateProfile,
        updateSubjectProgress,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (context === undefined) {
    throw new Error("useStudent must be used within a StudentProvider");
  }
  return context;
}

