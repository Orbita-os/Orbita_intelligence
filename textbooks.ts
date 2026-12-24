export const NCERT_PORTAL = "https://ncert.nic.in/textbook.php";

export const classes = [
  { id: "6", label: "Class 6" },
  { id: "7", label: "Class 7" },
  { id: "8", label: "Class 8" },
  { id: "9", label: "Class 9" },
  { id: "10", label: "Class 10" },
  { id: "11", label: "Class 11" },
  { id: "12", label: "Class 12" }
];

export const subjectsByClass: Record<string, string[]> = {
  "6": ["Mathematics", "Science", "English", "Social Science", "Hindi"],
  "7": ["Mathematics", "Science", "English", "Social Science", "Hindi"],
  "8": ["Mathematics", "Science", "English", "Social Science", "Hindi"],
  "9": ["Mathematics", "Science", "English", "Social Science", "Hindi"],
  "10": ["Mathematics", "Science", "English", "Social Science", "Hindi"],
  "11": ["Physics", "Chemistry", "Biology", "Mathematics", "English"],
  "12": ["Physics", "Chemistry", "Biology", "Mathematics", "English"]
};

// This is a navigation catalogue, not a claim that every subject is offered
// in every edition/session. Always verify availability on the official portal.
