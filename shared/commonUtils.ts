// A simple utility to format strings
export const formatWelcomeMessage = (username: string): string => {
  return `Welcome back, ${username}!`;
};

// A utility to validate if a profile is complete
export const isProfileActive = (status: boolean): string => {
  return status ? "Active" : "Inactive";
};