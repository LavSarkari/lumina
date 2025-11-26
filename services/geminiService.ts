
// AI Image generation is disabled to prevent quota limits and use static premium assets.
// This service is now a stub to satisfy import requirements without making API calls.
export const generateImage = async (prompt: string): Promise<string | null> => {
  console.warn("Gemini Image Generation is disabled. Returning null.");
  return null;
};
