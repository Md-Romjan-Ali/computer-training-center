'use client';

import { createContext, useContext, useState } from 'react';

const StudentDataContext = createContext(null);

export function StudentDataProvider({ children }) {
  const [studentData, setStudentData] = useState(null);

  return (
    <StudentDataContext.Provider value={{ studentData, setStudentData }}>
      {children}
    </StudentDataContext.Provider>
  );
}

export function useStudentData() {
  const context = useContext(StudentDataContext);

  if (!context) {
    throw new Error('useStudentData must be used within a StudentDataProvider');
  }

  return context;
}
