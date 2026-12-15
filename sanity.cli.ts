import { defineCliConfig } from "sanity/cli";

// Används bara av Sanity CLI (t.ex. backup-exporten), inte av webbplatsen.
export default defineCliConfig({
  api: { projectId: "ylp5n3um", dataset: "production" },
});
