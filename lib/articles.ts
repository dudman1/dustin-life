export type ArticleMeta = {
  path: string;
  title: string;
  description: string;
  updated: string; // YYYY-MM-DD
  updatedDisplay: string;
};

export const ARTICLES = {
  waitingPeriods: {
    path: "/articles/final-expense-waiting-periods",
    title: "Final expense insurance waiting periods, explained",
    description:
      "Some final expense policies pay the full benefit from the first day. Others limit it for the first few years. Here is how to tell which one you are looking at.",
    updated: "2026-12-31",
    updatedDisplay: "December 31, 2026",
  },
  prepaidFuneral: {
    path: "/articles/final-expense-vs-prepaid-funeral",
    title: "Final expense insurance or a prepaid funeral plan: how they differ",
    description:
      "One pays money to a person you choose. The other is a contract with a funeral home. A plain comparison of what each does well and what to ask first.",
    updated: "2026-12-31",
    updatedDisplay: "December 31, 2026",
  },
  beneficiary: {
    path: "/articles/final-expense-beneficiary-and-claims",
    title: "Choosing a beneficiary for final expense insurance, and how a claim works",
    description:
      "Who to name, who to name as a backup, and what your family will need to file a claim on a final expense policy.",
    updated: "2026-12-31",
    updatedDisplay: "December 31, 2026",
  },
} satisfies Record<string, ArticleMeta>;

export const ARTICLE_LIST: ArticleMeta[] = Object.values(ARTICLES);
