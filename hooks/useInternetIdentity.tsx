import React, { createContext, useContext, ReactNode } from 'react';

interface InternetIdentityContextType {
  principal?: string;
  isAuthenticated: boolean;
}

const InternetIdentityContext = createContext<InternetIdentityContextType | undefined>(undefined);

export const InternetIdentityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const value: InternetIdentityContextType = {
    principal: undefined,
    isAuthenticated: false,
  };

  return (
    <InternetIdentityContext.Provider value={value}>
      {children}
    </InternetIdentityContext.Provider>
  );
};

export const useInternetIdentity = () => {
  const context = useContext(InternetIdentityContext);
  if (!context) {
    throw new Error('useInternetIdentity must be used within InternetIdentityProvider');
  }
  return context;
};
