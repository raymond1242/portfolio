// Blog entries: conferences, certifications, talks, projects and notes. Unlike the rest of the site they don't come from
// the CV. Every entry is shown in full on /blog (as <article id={slug}>, so /blog#slug links to it), and the 3 most
// recent ones are listed in the "Blog" section of the home page, right after the hero, with their first image as a
// small 4:3 thumbnail. So make the first image the one that best represents the entry.
// To add one, add an object anywhere in the array: entries are sorted by date. Images go in a folder per entry,
// public/images/blog/<slug>/, as WebP with a long side of about 1600px (2x the 672px text column, rounded up). On /blog
// the first image is shown at the full width of the text, and the rest share one row below it at the same height.

export type PostType = "Conference" | "Competition" | "Certification" | "Talk" | "Project" | "Note"

export type PostImage = { src: string; alt: string; width: number; height: number }

// External pages about the entry, shown below its text on /blog as pill buttons. Give every entry official sources that
// back it up (the event's site, published results, a certificate's verification page), plus code or a paper when there
// are any. `kind` picks the button's icon: website (globe), results (trophy), program (schedule), code (GitHub), paper.
export type PostLinkKind = "website" | "results" | "program" | "code" | "paper"
export type PostLink = { kind: PostLinkKind; label: string; href: string }

export type Post = {
  slug: string // id of the entry on /blog: lowercase words joined by hyphens
  title: string
  type: PostType
  date: string // YYYY-MM-DD
  endDate?: string // YYYY-MM-DD, for events that last several days
  location?: string
  summary: string // one sentence, shown on the home page
  body: string[] // one string per paragraph, shown on /blog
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

// Newest first
export const posts = [...entries].sort((a, b) => b.date.localeCompare(a.date))

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

// "Nov 23, 2026", or a range such as "Oct 28 – 30, 2026" (with an en dash, like the rest of the site)
export function formatPostDate ({ date, endDate }: Post) {
  return endDate ? dateFormat.formatRange(new Date(date), new Date(endDate)) : dateFormat.format(new Date(date))
}
