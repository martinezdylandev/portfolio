/**
 * Formats a project name as a terminal-style identifier for the retro navigation.
 * Drops the subtitle after the first colon, lowercases it and joins words with hyphens.
 *
 * @example formatProjectName("Julieta Abdon: An Artistic Vision") // "julieta-abdon"
 */
export const formatProjectName = (projectName: string): string => {
   const colonIndex = projectName.indexOf(":");
   const trimmedName = colonIndex !== -1 ? projectName.slice(0, colonIndex) : projectName;

   return trimmedName.trim().toLowerCase().replace(/\s+/g, "-");
};
