import type { UserProfile } from "/shared/commonTypes";
import { formatWelcomeMessage } from "/shared/commonUtils";

// Dummy user data using the shared type
const currentUser: UserProfile = {
  id: "u123",
  username: "DevUser",
  email: "dev@example.com",
  isActive: true
};

const appRoot = document.getElementById('app');

if (appRoot) {
  // Using the shared utility function
  const message = formatWelcomeMessage(currentUser.username);

  appRoot.innerHTML = `
    <h1>${message}</h1>
    <p>User ID: ${currentUser.id}</p>
    <p>Status: ${currentUser.isActive ? 'Online' : 'Offline'}</p>
  `;
}