import type { Subject, SubjectId } from "./types";

export const SUBJECTS: readonly Subject[] = [
  {
    id: "telangana",
    name: "Telangana History & Culture",
    shortName: "Telangana",
    description:
      "Kakatiyas, Qutb Shahis, the 1948 integration, state symbols and festivals.",
  },
  {
    id: "polity",
    name: "Indian Polity",
    shortName: "Polity",
    description:
      "Fundamental Rights, key Articles, amendments and constitutional offices.",
  },
  {
    id: "science",
    name: "General Science",
    shortName: "Science",
    description: "Everyday physics, chemistry and biology asked in prelims.",
  },
  {
    id: "arithmetic",
    name: "Arithmetic",
    shortName: "Arithmetic",
    description:
      "Percentages, averages, interest, ratios, time and work, speed.",
  },
  {
    id: "reasoning",
    name: "Reasoning",
    shortName: "Reasoning",
    description:
      "Number series, coding-decoding, directions, blood relations, ranking.",
  },
  {
    id: "english",
    name: "English",
    shortName: "English",
    description:
      "Synonyms, antonyms, spelling, prepositions, voice and idioms.",
  },
];

export function getSubject(id: string): Subject | undefined {
  return SUBJECTS.find((subject) => subject.id === id);
}

export function isSubjectId(id: string): id is SubjectId {
  return SUBJECTS.some((subject) => subject.id === id);
}
