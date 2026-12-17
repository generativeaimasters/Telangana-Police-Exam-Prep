import type { Question, SubjectId } from "./types";

/**
 * Sample practice questions. They follow common prelims topics but are not
 * taken from any official question paper.
 */
export const QUESTIONS: readonly Question[] = [
  // Telangana History & Culture
  {
    id: "tg-1",
    subject: "telangana",
    text: "On which date was Telangana formed as the 29th state of India?",
    options: ["1 November 1956", "17 September 1948", "2 June 2014", "26 January 2014"],
    answer: "2 June 2014",
    explanation:
      "Telangana was formed on 2 June 2014 under the Andhra Pradesh Reorganisation Act, 2014. The day is celebrated as Telangana Formation Day.",
  },
  {
    id: "tg-2",
    subject: "telangana",
    text: "What is the state bird of Telangana?",
    options: ["Indian Peafowl", "Indian Roller (Palapitta)", "Rose-ringed Parakeet", "House Sparrow"],
    answer: "Indian Roller (Palapitta)",
    explanation:
      "The Indian Roller, known locally as Palapitta, is the state bird. The state animal is the spotted deer (Jinka).",
  },
  {
    id: "tg-3",
    subject: "telangana",
    text: "Bathukamma, a state festival of Telangana, is best known for:",
    options: [
      "Boat races on the Godavari",
      "Kite flying competitions",
      "Bull taming contests",
      "Arranging seasonal flowers into a cone and singing around it",
    ],
    answer: "Arranging seasonal flowers into a cone and singing around it",
    explanation:
      "Women stack flowers such as Tangedu and Gunugu into a cone, sing Bathukamma songs around it and finally immerse it in water.",
  },
  {
    id: "tg-4",
    subject: "telangana",
    text: "Which ruler built the Charminar in Hyderabad in 1591?",
    options: ["Muhammad Quli Qutb Shah", "Mir Osman Ali Khan", "Ibrahim Quli Qutb Shah", "Prataparudra"],
    answer: "Muhammad Quli Qutb Shah",
    explanation:
      "Muhammad Quli Qutb Shah, the fifth Qutb Shahi Sultan, built the Charminar in 1591. He is also credited with founding Hyderabad.",
  },
  {
    id: "tg-5",
    subject: "telangana",
    text: "The Ramappa Temple, a UNESCO World Heritage Site, was built during the rule of which dynasty?",
    options: ["Qutb Shahi", "Asaf Jahi", "Vijayanagara", "Kakatiya"],
    answer: "Kakatiya",
    explanation:
      "The temple at Palampet in Mulugu district was built in 1213 CE during the reign of Kakatiya ruler Ganapati Deva. UNESCO inscribed it in 2021.",
  },
  {
    id: "tg-6",
    subject: "telangana",
    text: "Hyderabad State joined the Indian Union after which operation in September 1948?",
    options: ["Operation Vijay", "Operation Polo", "Operation Blue Star", "Operation Meghdoot"],
    answer: "Operation Polo",
    explanation:
      "Operation Polo, the 'police action', began on 13 September 1948. On 17 September 1948 the Nizam announced a ceasefire and accepted the Indian Union.",
  },
  {
    id: "tg-7",
    subject: "telangana",
    text: "Komaram Bheem, the Gond tribal leader, is remembered for which slogan?",
    options: ["Do or Die", "Jai Jawan Jai Kisan", "Jal, Jangal, Zameen", "Inquilab Zindabad"],
    answer: "Jal, Jangal, Zameen",
    explanation:
      "Komaram Bheem fought against the Nizam's rule for tribal rights over water, forest and land: Jal, Jangal, Zameen.",
  },
  {
    id: "tg-8",
    subject: "telangana",
    text: "The Sammakka Saralamma Jatara is held at Medaram in which district?",
    options: ["Mulugu", "Adilabad", "Nalgonda", "Khammam"],
    answer: "Mulugu",
    explanation:
      "Medaram is in Mulugu district. The tribal festival is held once every two years and draws devotees from across India.",
  },

  // Indian Polity
  {
    id: "pol-1",
    subject: "polity",
    text: "Which Article of the Constitution protects the Right to Life and Personal Liberty?",
    options: ["Article 14", "Article 19", "Article 32", "Article 21"],
    answer: "Article 21",
    explanation:
      "Article 21 says no person shall be deprived of life or personal liberty except according to procedure established by law.",
  },
  {
    id: "pol-2",
    subject: "polity",
    text: "Dr. B. R. Ambedkar called which Article the 'heart and soul' of the Constitution?",
    options: ["Article 32", "Article 21", "Article 14", "Article 368"],
    answer: "Article 32",
    explanation:
      "Article 32, the Right to Constitutional Remedies, lets a person approach the Supreme Court directly to enforce Fundamental Rights.",
  },
  {
    id: "pol-3",
    subject: "polity",
    text: "The Constitution of India came into force on:",
    options: ["15 August 1947", "26 January 1950", "26 November 1949", "2 October 1950"],
    answer: "26 January 1950",
    explanation:
      "It was adopted on 26 November 1949 (Constitution Day) and came into force on 26 January 1950 (Republic Day).",
  },
  {
    id: "pol-4",
    subject: "polity",
    text: "Fundamental Duties were added to the Constitution by which amendment?",
    options: ["44th Amendment", "73rd Amendment", "42nd Amendment", "86th Amendment"],
    answer: "42nd Amendment",
    explanation:
      "The 42nd Amendment of 1976 added Part IVA (Article 51A) on the recommendation of the Swaran Singh Committee.",
  },
  {
    id: "pol-5",
    subject: "polity",
    text: "What is the minimum age to be elected President of India?",
    options: ["25 years", "30 years", "40 years", "35 years"],
    answer: "35 years",
    explanation:
      "Article 58 requires the President to be a citizen of India who has completed 35 years of age.",
  },
  {
    id: "pol-6",
    subject: "polity",
    text: "Who appoints the Governor of a state?",
    options: ["The Chief Minister", "The President of India", "The Prime Minister", "The Chief Justice of the High Court"],
    answer: "The President of India",
    explanation:
      "Under Article 155, the President appoints the Governor by warrant under his or her hand and seal.",
  },
  {
    id: "pol-7",
    subject: "polity",
    text: "Article 17 of the Constitution deals with:",
    options: ["Abolition of titles", "Equality before law", "Abolition of untouchability", "Freedom of religion"],
    answer: "Abolition of untouchability",
    explanation:
      "Article 17 abolishes untouchability and forbids its practice in any form. Abolition of titles is Article 18.",
  },
  {
    id: "pol-8",
    subject: "polity",
    text: "Which amendment gave constitutional status to Panchayati Raj institutions?",
    options: ["73rd Amendment", "42nd Amendment", "74th Amendment", "61st Amendment"],
    answer: "73rd Amendment",
    explanation:
      "The 73rd Amendment Act, 1992 added Part IX on Panchayats. The 74th Amendment covers urban local bodies.",
  },

  // General Science
  {
    id: "sci-1",
    subject: "science",
    text: "Deficiency of Vitamin C causes:",
    options: ["Rickets", "Night blindness", "Beriberi", "Scurvy"],
    answer: "Scurvy",
    explanation:
      "Scurvy causes bleeding gums and weakness. Rickets comes from lack of Vitamin D and night blindness from lack of Vitamin A.",
  },
  {
    id: "sci-2",
    subject: "science",
    text: "What is the SI unit of force?",
    options: ["Joule", "Newton", "Watt", "Pascal"],
    answer: "Newton",
    explanation:
      "One newton is the force that gives a 1 kg mass an acceleration of 1 m/s². Joule is energy, watt is power and pascal is pressure.",
  },
  {
    id: "sci-3",
    subject: "science",
    text: "Which gas makes up the largest share of Earth's atmosphere?",
    options: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"],
    answer: "Nitrogen",
    explanation: "Nitrogen is about 78% of dry air by volume. Oxygen is about 21%.",
  },
  {
    id: "sci-4",
    subject: "science",
    text: "Which is the largest organ of the human body?",
    options: ["Liver", "Brain", "Skin", "Lungs"],
    answer: "Skin",
    explanation: "The skin is the largest organ overall. The liver is the largest internal organ.",
  },
  {
    id: "sci-5",
    subject: "science",
    text: "What is the chemical formula of common salt?",
    options: ["KCl", "NaHCO₃", "CaCO₃", "NaCl"],
    answer: "NaCl",
    explanation:
      "Common salt is sodium chloride, NaCl. NaHCO₃ is baking soda and CaCO₃ is limestone.",
  },
  {
    id: "sci-6",
    subject: "science",
    text: "Which part of the cell is known as its 'powerhouse'?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    answer: "Mitochondria",
    explanation: "Mitochondria produce most of the cell's energy in the form of ATP.",
  },
  {
    id: "sci-7",
    subject: "science",
    text: "What is the pH of pure water at 25 °C?",
    options: ["7", "0", "5", "14"],
    answer: "7",
    explanation: "Pure water is neutral, with a pH of 7 at 25 °C. Below 7 is acidic and above 7 is basic.",
  },
  {
    id: "sci-8",
    subject: "science",
    text: "Which blood group is known as the universal donor?",
    options: ["AB positive", "A positive", "O negative", "B negative"],
    answer: "O negative",
    explanation:
      "O negative red cells carry no A, B or Rh antigens, so they can be given in emergencies. AB positive is the universal recipient.",
  },

  // Arithmetic
  {
    id: "ari-1",
    subject: "arithmetic",
    text: "What is 20% of 450?",
    options: ["80", "45", "90", "100"],
    answer: "90",
    explanation: "20% of 450 = 450 × 20 ÷ 100 = 90.",
  },
  {
    id: "ari-2",
    subject: "arithmetic",
    text: "Find the average of 12, 15, 18, 21 and 24.",
    options: ["18", "17", "19", "20"],
    answer: "18",
    explanation: "Sum = 90 and there are 5 numbers, so the average is 90 ÷ 5 = 18.",
  },
  {
    id: "ari-3",
    subject: "arithmetic",
    text: "What is the simple interest on ₹5,000 at 8% per annum for 3 years?",
    options: ["₹1,000", "₹1,500", "₹1,800", "₹1,200"],
    answer: "₹1,200",
    explanation: "SI = P × R × T ÷ 100 = 5,000 × 8 × 3 ÷ 100 = ₹1,200.",
  },
  {
    id: "ari-4",
    subject: "arithmetic",
    text: "A 150 m long train passes a pole in 15 seconds. What is its speed in km/h?",
    options: ["10 km/h", "36 km/h", "54 km/h", "45 km/h"],
    answer: "36 km/h",
    explanation: "Speed = 150 ÷ 15 = 10 m/s. Converting: 10 × 18 ÷ 5 = 36 km/h.",
  },
  {
    id: "ari-5",
    subject: "arithmetic",
    text: "Two numbers are in the ratio 3 : 5 and their sum is 64. What is the larger number?",
    options: ["24", "32", "40", "45"],
    answer: "40",
    explanation: "Total parts = 8, so one part = 64 ÷ 8 = 8. The larger number = 5 × 8 = 40.",
  },
  {
    id: "ari-6",
    subject: "arithmetic",
    text: "An article bought for ₹800 is sold for ₹920. What is the profit percentage?",
    options: ["15%", "12%", "20%", "120%"],
    answer: "15%",
    explanation: "Profit = ₹120. Profit % = 120 ÷ 800 × 100 = 15%.",
  },
  {
    id: "ari-7",
    subject: "arithmetic",
    text: "A can finish a work in 10 days and B in 15 days. How long will they take working together?",
    options: ["5 days", "12.5 days", "8 days", "6 days"],
    answer: "6 days",
    explanation: "One day's work = 1/10 + 1/15 = 5/30 = 1/6. So together they need 6 days.",
  },
  {
    id: "ari-8",
    subject: "arithmetic",
    text: "What is the compound interest on ₹10,000 at 10% per annum for 2 years, compounded annually?",
    options: ["₹2,000", "₹2,100", "₹2,200", "₹1,100"],
    answer: "₹2,100",
    explanation: "Amount = 10,000 × 1.1 × 1.1 = ₹12,100, so CI = 12,100 − 10,000 = ₹2,100.",
  },

  // Reasoning
  {
    id: "rea-1",
    subject: "reasoning",
    text: "Find the next number: 2, 6, 12, 20, 30, ?",
    options: ["40", "36", "42", "44"],
    answer: "42",
    explanation: "The differences are 4, 6, 8, 10, so the next difference is 12: 30 + 12 = 42.",
  },
  {
    id: "rea-2",
    subject: "reasoning",
    text: "Find the odd one out: Apple, Mango, Potato, Banana",
    options: ["Apple", "Mango", "Potato", "Banana"],
    answer: "Potato",
    explanation: "Apple, mango and banana are fruits. Potato is a vegetable (a tuber).",
  },
  {
    id: "rea-3",
    subject: "reasoning",
    text: "If CAT is written as DBU, how is DOG written in the same code?",
    options: ["EPH", "EOH", "DPH", "FQI"],
    answer: "EPH",
    explanation: "Each letter moves one step forward: D→E, O→P, G→H.",
  },
  {
    id: "rea-4",
    subject: "reasoning",
    text: "A is the brother of B. B is the mother of C. How is A related to C?",
    options: ["Father", "Brother", "Grandfather", "Maternal uncle"],
    answer: "Maternal uncle",
    explanation: "A is the brother of C's mother, so A is C's maternal uncle.",
  },
  {
    id: "rea-5",
    subject: "reasoning",
    text: "Ravi faces North. He turns 90° clockwise and then turns 180°. Which direction is he facing now?",
    options: ["East", "West", "South", "North"],
    answer: "West",
    explanation: "North turned 90° clockwise is East. Turning 180° from East faces West.",
  },
  {
    id: "rea-6",
    subject: "reasoning",
    text: "If today is Monday, what day will it be after 10 days?",
    options: ["Wednesday", "Friday", "Thursday", "Tuesday"],
    answer: "Thursday",
    explanation: "10 days = 1 week + 3 days. Monday + 3 days = Thursday.",
  },
  {
    id: "rea-7",
    subject: "reasoning",
    text: "In a row, Kiran is 7th from the left and 12th from the right. How many people are in the row?",
    options: ["19", "17", "18", "20"],
    answer: "18",
    explanation: "Total = position from left + position from right − 1 = 7 + 12 − 1 = 18.",
  },
  {
    id: "rea-8",
    subject: "reasoning",
    text: "Complete the series: 3, 9, 27, 81, ?",
    options: ["162", "243", "324", "108"],
    answer: "243",
    explanation: "Each term is multiplied by 3: 81 × 3 = 243.",
  },

  // English
  {
    id: "eng-1",
    subject: "english",
    text: "Choose the synonym of 'Brave'.",
    options: ["Timid", "Lazy", "Courageous", "Careless"],
    answer: "Courageous",
    explanation: "Brave and courageous both mean ready to face danger. Timid is an antonym.",
  },
  {
    id: "eng-2",
    subject: "english",
    text: "Choose the antonym of 'Ancient'.",
    options: ["Modern", "Old", "Historic", "Aged"],
    answer: "Modern",
    explanation: "Ancient means very old, so its opposite is modern.",
  },
  {
    id: "eng-3",
    subject: "english",
    text: "Choose the correctly spelt word.",
    options: ["Acommodation", "Accomodation", "Acomodation", "Accommodation"],
    answer: "Accommodation",
    explanation: "Accommodation has a double 'c' and a double 'm'.",
  },
  {
    id: "eng-4",
    subject: "english",
    text: "Fill in the blank: She has been working here ___ 2019.",
    options: ["for", "since", "from", "by"],
    answer: "since",
    explanation: "Use 'since' with a point in time (2019) and 'for' with a period of time (five years).",
  },
  {
    id: "eng-5",
    subject: "english",
    text: "One word for 'a person who cannot read or write':",
    options: ["Ignorant", "Illiterate", "Innocent", "Immature"],
    answer: "Illiterate",
    explanation: "An illiterate person is unable to read or write.",
  },
  {
    id: "eng-6",
    subject: "english",
    text: "Change into passive voice: 'The police caught the thief.'",
    options: [
      "The thief is caught by the police.",
      "The thief has been caught by the police.",
      "The thief was caught by the police.",
      "The police were caught by the thief.",
    ],
    answer: "The thief was caught by the police.",
    explanation:
      "The active sentence is in simple past tense, so the passive uses 'was' + past participle: was caught.",
  },
  {
    id: "eng-7",
    subject: "english",
    text: "What does the idiom 'break the ice' mean?",
    options: [
      "To break something cold",
      "To start a conversation in an awkward or formal situation",
      "To cancel a plan at the last minute",
      "To become very angry",
    ],
    answer: "To start a conversation in an awkward or formal situation",
    explanation: "To break the ice is to say or do something that eases tension among people who have just met.",
  },
  {
    id: "eng-8",
    subject: "english",
    text: "Choose the correct article: He is ___ honest officer.",
    options: ["a", "an", "the", "no article"],
    answer: "an",
    explanation: "The 'h' in 'honest' is silent, so the word starts with a vowel sound and takes 'an'.",
  },
];

export function getQuestionsBySubject(subjectId: SubjectId): Question[] {
  return QUESTIONS.filter((question) => question.subject === subjectId);
}
