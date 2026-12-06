// Entries are sorted by date below. The first image is the entry's thumbnail on the home page.

export type PostType = "Conference" | "Competition" | "Certification" | "Talk" | "Project" | "Note"

export type PostImage = { src: string; alt: string; width: number; height: number }

// Official sources only: the event's site, published results or a verification page
export type PostLinkKind = "website" | "results" | "program" | "code" | "paper"
export type PostLink = { kind: PostLinkKind; label: string; href: string }

export type Post = {
  slug: string
  title: string
  type: PostType
  date: string // YYYY-MM-DD
  endDate?: string
  location?: string
  summary: string // one sentence, for the home page
  body: string[] // one string per paragraph
  links?: PostLink[]
  images?: PostImage[]
}

const entries: Post[] = [
  {
    slug: "simbig-2026-shared-task",
    title: "5th place at the SIMBig 2026 Shared Task",
    type: "Competition",
    date: "2026-10-30",
    summary: "As team Innova, I built a speech recognition system for Puno Quechua that beat the organizers' strongest baseline.",
    body: [
      "I competed as team Innova in Task 1 of the SIMBig 2026 Shared Task: building a speech recognition system for Puno Quechua, an Indigenous language of Peru, from Mozilla Common Voice data. Of the 28 registered teams, 10 made the final leaderboard. Innova placed 5th with a 17.16% word error rate, one of five teams to beat the organizers' strongest baseline (18.81%).",
      "The system fine-tunes a published XLS-R-300M checkpoint on the organizers' curated text and decodes spontaneous speech with a character-level language model. The main lesson was about evaluation: most of the gain came from the curated spelling rather than the acoustic model, and the standard split shares every development sentence with training, so I selected models on a split that keeps both speakers and sentences apart.",
      "Prof. Rosa Paccotacya-Yanque (San Pablo Catholic University) advised the work and co-authored the system description paper.",
    ],
    links: [
      { kind: "results", label: "Final leaderboard", href: "https://quechuabase.github.io/SimBigASR2026/#task1" },
      { kind: "website", label: "Shared task page", href: "https://simbig.org/SIMBig2026/en/sharedtask.html" },
      { kind: "code", label: "Code on GitHub", href: "https://github.com/raymond1242/asr-puno-quechua" },
    ],
    images: [
      {
        src: "/images/blog/simbig-2026-shared-task/leaderboard.webp",
        alt: "Task 1 final leaderboard, with Innova's row highlighted in 5th place, above the organizers' omniLLM7B_v2 baseline",
        width: 1144,
        height: 1050,
      },
    ],
  },
  {
    slug: "simbig-2026",
    title: "SIMBig 2026",
    type: "Conference",
    date: "2026-10-28",
    endDate: "2026-10-30",
    location: "Arequipa, Peru",
    summary: "Three days of talks on data science, big data and AI at the International Conference on Information Management and Big Data.",
    body: [
      "From October 28 to 30 I attended SIMBig 2026, the 13th International Conference on Information Management and Big Data, hosted by the Department of Computing at San Pablo Catholic University. The program covered data science, big data and AI, the areas I work in and study in my M.Sc. in Data Science.",
      "My main takeaway came from its shared task on speech recognition for Puno Quechua, where I competed: for low-resource languages, data quality and careful evaluation matter as much as the model itself.",
    ],
    links: [
      { kind: "website", label: "SIMBig 2026", href: "https://simbig.org/SIMBig2026/" },
      { kind: "program", label: "Conference program", href: "https://simbig.org/SIMBig2026/en/program.html" },
    ],
    images: [
      {
        src: "/images/blog/simbig-2026/conference.webp",
        alt: "At SIMBig 2026, in front of the conference's title slide",
        width: 1600,
        height: 1200,
      },
      {
        src: "/images/blog/simbig-2026/brochure.webp",
        alt: "SIMBig 2026 brochure: 13th International Conference on Information Management and Big Data, October 28 – 30, 2026",
        width: 900,
        height: 1350,
      },
      {
        src: "/images/blog/simbig-2026/certificate.webp",
        alt: "SIMBig 2026 certificate of participation",
        width: 1600,
        height: 1132,
      },
    ],
  },
]

export const posts = [...entries].sort((a, b) => b.date.localeCompare(a.date))

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

export function formatPostDate ({ date, endDate }: Post) {
  return endDate ? dateFormat.formatRange(new Date(date), new Date(endDate)) : dateFormat.format(new Date(date))
}
