import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "694bed47af6f8bd6b3d07062", 
  requiresAuth: true // Ensure authentication is required for all operations
});
