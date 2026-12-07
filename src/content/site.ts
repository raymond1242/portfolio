const title = "Software Engineer"
const summary = "5+ years in backend development, cloud-native solutions, and data engineering: Python, AWS, Snowflake, and AI agents."

export const site = {
  url: "https://raymond-portfolio.vercel.app",
  name: "Raymond Negron",
  title,
  summary,
  description: `${title} with ${summary}`,
}

export const defaultTitle = `${site.name} | ${site.title}`

// A page that sets openGraph replaces the layout's whole object, so it spreads this one
export const baseOpenGraph = { type: "website", siteName: site.name, locale: "en_US" } as const
