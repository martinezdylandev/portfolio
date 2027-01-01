import { formatProjectName } from "../formatProjectName";

describe("formatProjectName", () => {
   test("should drop the subtitle after the colon and hyphenate the name", () => {
      expect(formatProjectName("Julieta Abdon: An Artistic Vision")).toBe("julieta-abdon");
   });

   test("should lowercase a single-word name", () => {
      expect(formatProjectName("ABV: Design in Motion")).toBe("abv");
   });

   test("should keep existing hyphens", () => {
      expect(formatProjectName("P-E-M: Breaking the Chains")).toBe("p-e-m");
   });

   test("should format the whole name when there is no colon", () => {
      expect(formatProjectName("En Marte")).toBe("en-marte");
   });

   test("should collapse repeated whitespace into a single hyphen", () => {
      expect(formatProjectName("  Julieta   Abdon  ")).toBe("julieta-abdon");
   });
});
