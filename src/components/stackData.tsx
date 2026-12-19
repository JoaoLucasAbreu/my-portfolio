import {
  siAkamai,
  siAnthropic,
  siApachekafka,
  siApachespark,
  siClaude,
  siCloudflare,
  siDocker,
  siDotnet,
  siFlutter,
  siGithubactions,
  siGithubcopilot,
  siGo,
  siGooglecloud,
  siGooglegemini,
  siGrafana,
  siKotlin,
  siKubernetes,
  siLangchain,
  siLinux,
  siModelcontextprotocol,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPrisma,
  siPython,
  siQdrant,
  siReact,
  siSelenium,
  siSentry,
  siSnowflake,
  siSpringboot,
  siTailwindcss,
  siTypescript,
} from 'simple-icons'

export type SimpleIcon = { title: string; hex: string; path: string }

export type Tech = {
  name: string
  color: string
  /** simple-icons path, or a custom drawing for brands not in that set */
  icon: SimpleIcon | React.ReactNode
}

const light = '#eafbf7'

/** Dark brand colours would vanish on the dark background. */
function readable(hex: string) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.28 ? light : `#${hex}`
}

const si = (icon: SimpleIcon, name = icon.title): Tech => ({ name, color: readable(icon.hex), icon })

const custom = (name: string, color: string, node: React.ReactNode): Tech => ({ name, color, icon: node })

const AWS = (
  <>
    <text x="12" y="12.6" textAnchor="middle" fontSize="9.6" fontWeight="800" fontFamily="Arial, sans-serif" fill="currentColor">
      aws
    </text>
    <path d="M4.2 15.6c4.8 2.9 10.6 2.9 15.4 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M17.4 14.7l2.5.7-.8 2.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </>
)
const AZURE = (
  <>
    <path d="M9.6 3h5.2L8.1 21H2.4z" fill="currentColor" />
    <path d="M15.8 6.8 21.6 21H9.4l6.4-1.9-3.4-4.1z" fill="currentColor" opacity="0.75" />
  </>
)
const mono = (text: string, size = 9) => (
  <text x="12" y="15.5" textAnchor="middle" fontSize={size} fontWeight="800" fontFamily="Arial, sans-serif" fill="currentColor">
    {text}
  </text>
)

export const BRANCHES: Tech[][] = [
  [custom('AWS', '#FF9900', AWS), custom('Azure', '#0089D6', AZURE), si(siGooglecloud, 'Google Cloud')],
  [custom('Azion', '#F3652B', mono('az', 11)), si(siCloudflare), si(siAkamai)],
  [
    si(siTypescript),
    si(siNodedotjs, 'Node.js'),
    si(siNestjs, 'NestJS'),
    si(siDotnet, '.NET'),
    custom('C#', '#9B4F96', mono('C#', 10)),
    si(siPython),
    si(siGo),
    si(siOpenjdk, 'Java'),
    si(siSpringboot, 'Spring Boot'),
  ],
  [si(siReact), si(siNextdotjs, 'Next.js'), si(siTailwindcss, 'Tailwind'), si(siFlutter), si(siKotlin)],
  [
    si(siDocker),
    si(siKubernetes),
    si(siGithubactions, 'GitHub Actions'),
    si(siApachekafka, 'Kafka'),
    si(siApachespark, 'PySpark'),
    si(siPostgresql, 'SQL'),
    si(siPrisma),
    si(siSnowflake),
    si(siGrafana),
    si(siSentry),
    si(siSelenium),
    si(siLinux),
  ],
  [
    si(siClaude),
    si(siAnthropic),
    custom('OpenAI', light, mono('AI', 10)),
    si(siGooglegemini, 'Gemini'),
    si(siLangchain, 'LangGraph'),
    si(siModelcontextprotocol, 'MCP'),
    si(siQdrant),
    si(siGithubcopilot, 'Copilot'),
  ],
]

export const STACK_NAMES = BRANCHES.flat().map((t) => t.name)
