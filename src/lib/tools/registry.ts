import type { ToolEntry } from "./types";
import { JsonFormatter } from "@/components/tools/json-formatter";
import { Base64Tool } from "@/components/tools/base64";
import { UrlEncoderTool } from "@/components/tools/url-encoder";
import { CaseConverter } from "@/components/tools/case-converter";
import { YamlJsonTool } from "@/components/tools/yaml-json";
import { MarkdownPreview } from "@/components/tools/markdown-preview";
import { RegexTester } from "@/components/tools/regex-tester";
import { DiffChecker } from "@/components/tools/diff-checker";
import { JwtDecoder } from "@/components/tools/jwt-decoder";
import { UuidGenerator } from "@/components/tools/uuid-generator";
import { HashGenerator } from "@/components/tools/hash-generator";
import { PasswordGenerator } from "@/components/tools/password-generator";
import { UnixTimestampTool } from "@/components/tools/unix-timestamp";
import { ColorConverter } from "@/components/tools/color-converter";
import { LoremIpsumGenerator } from "@/components/tools/lorem-ipsum";

export const TOOLS: ToolEntry[] = [
  {
    Component: JsonFormatter,
    meta: {
      slug: "json-formatter",
      name: "JSON Formatter & Validator",
      shortDescription: "Format, validate, and pretty-print JSON instantly in your browser.",
      category: "json",
      keywords: ["json formatter", "json validator", "json beautifier", "pretty print json"],
      relatedSlugs: ["yaml-to-json", "diff-checker", "jwt-decoder"],
      content: {
        intro:
          "JSON (JavaScript Object Notation) is a lightweight data format used everywhere from API responses to config files. Minified or hand-written JSON is often hard to read — this tool parses your JSON, validates it, and re-prints it with consistent indentation so you can actually read it.",
        howItWorks: [
          "Paste or type JSON into the input box on the left.",
          "The tool parses it with a standard JSON parser and reports any syntax errors immediately.",
          "Valid JSON is reformatted with 2-space indentation in the output box, ready to copy.",
        ],
        faq: [
          {
            question: "Does this send my JSON to a server?",
            answer:
              "No. Parsing and formatting happen entirely in your browser using JavaScript's built-in JSON parser — your data never leaves your device.",
          },
          {
            question: "Why does it say my JSON is invalid?",
            answer:
              "Common causes are trailing commas, single quotes instead of double quotes, or missing quotes around keys. The error message includes the position where parsing failed.",
          },
          {
            question: "Can I minify JSON instead of formatting it?",
            answer:
              "This tool focuses on pretty-printing. If you need compact JSON for production, remove whitespace with JSON.stringify(obj) without the indentation argument.",
          },
        ],
      },
    },
  },
  {
    Component: Base64Tool,
    meta: {
      slug: "base64-encode-decode",
      name: "Base64 Encode / Decode",
      shortDescription: "Encode text to Base64 or decode Base64 back to plain text.",
      category: "encoding",
      keywords: ["base64 encode", "base64 decode", "base64 converter"],
      relatedSlugs: ["url-encoder-decoder", "hash-generator", "json-formatter"],
      content: {
        intro:
          "Base64 is a way of encoding binary or text data using only 64 printable ASCII characters, commonly used to embed data in URLs, JSON, or email. This tool converts text to and from Base64 directly in your browser.",
        howItWorks: [
          "Choose Encode to turn plain text into Base64, or Decode to turn Base64 back into text.",
          "Type or paste your input — the output updates live.",
          "Unicode text is handled correctly via UTF-8 encoding before the Base64 conversion.",
        ],
        faq: [
          {
            question: "Is Base64 encryption?",
            answer:
              "No — Base64 is an encoding, not encryption. It's trivially reversible and provides no confidentiality. Don't use it to protect sensitive data.",
          },
          {
            question: "Why do I get an error when decoding?",
            answer:
              "The input isn't valid Base64 — it may contain characters outside the Base64 alphabet, or be missing padding characters.",
          },
        ],
      },
    },
  },
  {
    Component: UrlEncoderTool,
    meta: {
      slug: "url-encoder-decoder",
      name: "URL Encoder / Decoder",
      shortDescription: "Percent-encode or decode URLs and query string parameters.",
      category: "encoding",
      keywords: ["url encoder", "url decoder", "percent encoding", "uri encode"],
      relatedSlugs: ["base64-encode-decode", "json-formatter", "regex-tester"],
      content: {
        intro:
          "URLs can only safely contain a limited set of characters. URL (percent) encoding replaces unsafe characters — spaces, symbols, non-ASCII text — with a % followed by their hex code, so they survive being placed in a URL or query string.",
        howItWorks: [
          "Switch between Encode and Decode.",
          "Encoding uses encodeURIComponent, which is safe for query string values (it escapes &, =, ? etc.).",
          "Decoding reverses percent-encoded sequences back into readable text.",
        ],
        faq: [
          {
            question: "What's the difference between encodeURI and encodeURIComponent?",
            answer:
              "encodeURI leaves characters like / and & untouched because it expects a full URL. encodeURIComponent escapes those too, since it's meant for individual query parameter values — this tool uses the component variant, the one you want for query strings.",
          },
          {
            question: "Why does a + sometimes mean space instead of %20?",
            answer:
              "Inside an application/x-www-form-urlencoded body (classic HTML form submissions), spaces are encoded as + rather than %20. This tool uses the %20 convention used by encodeURIComponent.",
          },
        ],
      },
    },
  },
  {
    Component: CaseConverter,
    meta: {
      slug: "case-converter",
      name: "Case Converter",
      shortDescription: "Convert text between camelCase, snake_case, kebab-case, and more.",
      category: "text",
      keywords: ["case converter", "camel case", "snake case", "kebab case", "pascal case"],
      relatedSlugs: ["json-formatter", "regex-tester", "lorem-ipsum-generator"],
      content: {
        intro:
          "Different programming languages and style guides expect different casing conventions — camelCase for JavaScript variables, snake_case for Python and databases, kebab-case for URLs and CSS classes. This tool converts any input into every common casing style at once.",
        howItWorks: [
          "Type any phrase, identifier, or sentence into the input field.",
          "The tool splits it into words (handling spaces, hyphens, underscores, and camelCase boundaries) and rejoins them in each target case.",
          "Click Copy next to any result to grab it.",
        ],
        faq: [
          {
            question: "Does it handle existing camelCase or snake_case input?",
            answer:
              "Yes — the word-splitting logic detects camelCase boundaries and existing separators (spaces, hyphens, underscores) so you can convert from any of these formats to any other.",
          },
          {
            question: "What's CONSTANT_CASE used for?",
            answer:
              "It's the conventional style for constants in many languages (e.g. Java, Python module-level constants) — all uppercase words joined by underscores.",
          },
        ],
      },
    },
  },
  {
    Component: YamlJsonTool,
    meta: {
      slug: "yaml-to-json",
      name: "YAML ↔ JSON Converter",
      shortDescription: "Convert YAML configuration files to JSON and back.",
      category: "json",
      keywords: ["yaml to json", "json to yaml", "yaml converter", "yaml validator"],
      relatedSlugs: ["json-formatter", "diff-checker", "regex-tester"],
      content: {
        intro:
          "YAML is a human-friendly config format used by tools like Docker Compose, Kubernetes, and GitHub Actions, while JSON is the universal format for APIs and JavaScript. This tool converts between the two so you don't have to hand-translate indentation into braces.",
        howItWorks: [
          "Choose the direction: YAML → JSON or JSON → YAML.",
          "Paste your input — parsing errors (like inconsistent indentation) are shown immediately.",
          "The converted result appears on the right, ready to copy.",
        ],
        faq: [
          {
            question: "Does it support YAML anchors and references?",
            answer:
              "Yes, the underlying parser (js-yaml) supports standard YAML 1.2 features including anchors, aliases, and multi-document handling for typical config files.",
          },
          {
            question: "Why did my JSON → YAML conversion reorder my keys?",
            answer:
              "It shouldn't — object key order is preserved from the source JSON. If something looks reordered, check whether your JSON parser or editor already changed the order before pasting.",
          },
        ],
      },
    },
  },
  {
    Component: MarkdownPreview,
    meta: {
      slug: "markdown-preview",
      name: "Markdown Preview",
      shortDescription: "Write Markdown and see the rendered HTML output live.",
      category: "text",
      keywords: ["markdown preview", "markdown editor", "markdown to html"],
      relatedSlugs: ["json-formatter", "diff-checker", "case-converter"],
      content: {
        intro:
          "Markdown is the lightweight markup language behind README files, GitHub comments, and countless static site generators. This tool renders your Markdown live so you can check formatting before committing it anywhere.",
        howItWorks: [
          "Type Markdown in the left panel — headings, bold/italic text, lists, links, and code blocks are all supported.",
          "The right panel renders it as HTML in real time.",
          "Output is sanitized before rendering, so pasted HTML can't execute scripts in your browser.",
        ],
        faq: [
          {
            question: "Does it support GitHub-flavored Markdown extensions like tables?",
            answer:
              "Core GFM features like fenced code blocks and lists are supported. Some extended syntax (tables, task lists) depends on the underlying renderer's defaults.",
          },
          {
            question: "Is my content sent anywhere?",
            answer: "No — rendering happens entirely client-side in your browser.",
          },
        ],
      },
    },
  },
  {
    Component: RegexTester,
    meta: {
      slug: "regex-tester",
      name: "Regex Tester",
      shortDescription: "Test regular expressions against sample text with live match highlighting.",
      category: "text",
      keywords: ["regex tester", "regular expression tester", "regex checker"],
      relatedSlugs: ["case-converter", "diff-checker", "json-formatter"],
      content: {
        intro:
          "Regular expressions are powerful but notoriously easy to get subtly wrong. This tool lets you test a pattern against real sample text and see exactly what it matches, with common flags (global, case-insensitive, multiline, dotall) toggleable.",
        howItWorks: [
          "Type your pattern (without slashes) into the pattern field.",
          "Toggle flags — g, i, m, s — to change matching behavior.",
          "Paste sample text below; matches are highlighted live using JavaScript's native RegExp engine.",
        ],
        faq: [
          {
            question: "What regex flavor does this use?",
            answer:
              "JavaScript's native RegExp engine (ECMAScript regex syntax) — the same one used in browsers and Node.js.",
          },
          {
            question: "Why aren't all matches highlighted?",
            answer:
              "Without the global (g) flag, only the first match is returned, matching how JavaScript's String.match behaves by default.",
          },
        ],
      },
    },
  },
  {
    Component: DiffChecker,
    meta: {
      slug: "diff-checker",
      name: "Text Diff Checker",
      shortDescription: "Compare two blocks of text and see what changed, line by line or word by word.",
      category: "text",
      keywords: ["diff checker", "text compare", "compare two files online"],
      relatedSlugs: ["json-formatter", "yaml-to-json", "markdown-preview"],
      content: {
        intro:
          "Whether you're comparing two config files, two versions of a paragraph, or API responses before and after a change, a visual diff makes it far faster to spot what actually changed than reading both versions side by side.",
        howItWorks: [
          "Paste the original text on the left and the changed version on the right.",
          "Choose to compare by line (good for code/config) or by word (good for prose).",
          "Additions are highlighted green, removals are highlighted red and struck through.",
        ],
        faq: [
          {
            question: "Can I diff JSON or YAML files?",
            answer:
              "Yes — paste the raw text of each file. For structural (key-aware) comparison rather than plain text, format both with the JSON Formatter first so differences in whitespace don't show up as noise.",
          },
        ],
      },
    },
  },
  {
    Component: JwtDecoder,
    meta: {
      slug: "jwt-decoder",
      name: "JWT Decoder",
      shortDescription: "Decode a JSON Web Token to inspect its header, payload, and expiry.",
      category: "jwt",
      keywords: ["jwt decoder", "decode jwt", "jwt debugger", "json web token"],
      relatedSlugs: ["base64-encode-decode", "hash-generator", "json-formatter"],
      content: {
        intro:
          "A JSON Web Token (JWT) is a compact, Base64URL-encoded structure used for authentication and authorization. It's made of three parts — header, payload, and signature — separated by dots. This tool decodes the header and payload so you can inspect claims like expiry, issuer, and subject without writing any code.",
        howItWorks: [
          "Paste a JWT (the full header.payload.signature string).",
          "The header and payload are Base64URL-decoded and parsed as JSON.",
          "If an exp claim is present, the tool tells you whether the token is expired and when it expires or expired.",
        ],
        faq: [
          {
            question: "Does this verify the signature?",
            answer:
              "No — verifying a signature requires the issuer's secret (HMAC algorithms) or public key (RSA/ECDSA algorithms), which this tool doesn't have. It only decodes and displays the claims; treat any claims as unverified.",
          },
          {
            question: "Is my token sent to a server?",
            answer:
              "No — decoding happens entirely in your browser. That said, avoid pasting production tokens with sensitive claims into any third-party tool as a general security habit.",
          },
        ],
      },
    },
  },
  {
    Component: UuidGenerator,
    meta: {
      slug: "uuid-generator",
      name: "UUID Generator",
      shortDescription: "Generate cryptographically random UUIDs (v4) in bulk.",
      category: "generators",
      keywords: ["uuid generator", "guid generator", "random uuid v4"],
      relatedSlugs: ["password-generator", "hash-generator", "json-formatter"],
      content: {
        intro:
          "A UUID (Universally Unique Identifier) is a 128-bit value used to identify records, sessions, or objects without a central coordinating authority. This tool generates version 4 (random) UUIDs using your browser's cryptographically secure random number generator.",
        howItWorks: [
          "Set how many UUIDs you want (up to 100).",
          "Click Generate to create a new batch instantly using crypto.randomUUID().",
          "Copy an individual UUID or all of them at once.",
        ],
        faq: [
          {
            question: "How unlikely is a UUID collision?",
            answer:
              "A v4 UUID has 122 random bits. You'd need to generate roughly a billion per second for about 85 years before a 50% chance of a single collision — collisions are not a practical concern.",
          },
          {
            question: "Are these UUIDs generated on a server?",
            answer:
              "No — they're generated locally in your browser using the Web Crypto API, which is cryptographically secure.",
          },
        ],
      },
    },
  },
  {
    Component: HashGenerator,
    meta: {
      slug: "hash-generator",
      name: "Hash Generator (SHA-1 / SHA-256 / SHA-512)",
      shortDescription: "Generate SHA-1, SHA-256, SHA-384, and SHA-512 hashes from text.",
      category: "security",
      keywords: ["hash generator", "sha256 generator", "sha1 online", "text to hash"],
      relatedSlugs: ["uuid-generator", "password-generator", "base64-encode-decode"],
      content: {
        intro:
          "Cryptographic hash functions turn any input into a fixed-length fingerprint — useful for verifying file integrity, comparing values without storing the original, or generating deterministic identifiers. This tool computes several common hash algorithms from text using your browser's native Web Crypto API.",
        howItWorks: [
          "Type or paste text into the input box.",
          "SHA-1, SHA-256, SHA-384, and SHA-512 hashes are computed live using crypto.subtle.digest.",
          "Copy any hash with one click.",
        ],
        faq: [
          {
            question: "Why isn't MD5 included?",
            answer:
              "MD5 is cryptographically broken — collisions can be generated deliberately, so it shouldn't be used for anything security-sensitive. It's omitted to avoid encouraging its use; SHA-256 or SHA-512 are the modern defaults.",
          },
          {
            question: "Can I hash a file instead of text?",
            answer:
              "Yes — switch to File mode and choose a file. It's read and hashed directly in your browser via the File and Web Crypto APIs; the file itself is never uploaded anywhere.",
          },
        ],
      },
    },
  },
  {
    Component: PasswordGenerator,
    meta: {
      slug: "password-generator",
      name: "Password Generator",
      shortDescription: "Generate strong, random passwords with adjustable length and character sets.",
      category: "security",
      keywords: ["password generator", "random password", "strong password generator"],
      relatedSlugs: ["uuid-generator", "hash-generator", "jwt-decoder"],
      content: {
        intro:
          "Weak or reused passwords are one of the most common causes of account compromise. This tool generates random passwords using a cryptographically secure random number generator, with adjustable length and character sets, plus an entropy estimate so you know how strong the result actually is.",
        howItWorks: [
          "Adjust the length slider and toggle which character sets to include (lowercase, uppercase, digits, symbols).",
          "A new password is generated automatically using crypto.getRandomValues, and an entropy estimate (in bits) is shown below it.",
          "Click New for another random password, or Copy to use the current one.",
        ],
        faq: [
          {
            question: "How much entropy is enough?",
            answer:
              "Roughly 60+ bits is considered strong for most accounts; 80+ bits is comfortable even against sustained offline attacks. Longer passwords with mixed character sets increase entropy fastest.",
          },
          {
            question: "Are generated passwords stored anywhere?",
            answer:
              "No — generation happens entirely in your browser and nothing is transmitted or logged.",
          },
        ],
      },
    },
  },
  {
    Component: UnixTimestampTool,
    meta: {
      slug: "unix-timestamp-converter",
      name: "Unix Timestamp Converter",
      shortDescription: "Convert Unix timestamps to human-readable dates, and back.",
      category: "dates",
      keywords: ["unix timestamp converter", "epoch converter", "timestamp to date"],
      relatedSlugs: ["jwt-decoder", "hash-generator", "json-formatter"],
      content: {
        intro:
          "A Unix timestamp counts seconds (or milliseconds) since January 1, 1970 UTC — the standard way computers represent time internally. This tool converts timestamps to readable dates and vice versa, and shows the current timestamp for quick reference.",
        howItWorks: [
          "Paste a timestamp (in seconds or milliseconds — the tool detects which based on digit count) to see it as a UTC date, ISO 8601 string, local time, and relative time.",
          "Or pick a date and time to get its equivalent Unix timestamp.",
          "The current timestamp updates on page load for quick copy-paste.",
        ],
        faq: [
          {
            question: "How do I know if my timestamp is seconds or milliseconds?",
            answer:
              "A 10-digit number is seconds (covers dates up to the year 2286); a 13-digit number is milliseconds. This tool detects it automatically by length.",
          },
          {
            question: "Why is the Unix epoch January 1, 1970?",
            answer:
              "It was an arbitrary but convenient reference point chosen by early Unix developers — it predates most systems that use it today, but has stuck as the universal standard.",
          },
        ],
      },
    },
  },
  {
    Component: ColorConverter,
    meta: {
      slug: "color-converter",
      name: "Color Converter (HEX / RGB / HSL)",
      shortDescription: "Convert colors between HEX, RGB, and HSL formats instantly, with a live swatch preview.",
      category: "colors",
      keywords: ["color converter", "hex to rgb", "rgb to hsl", "hsl to hex"],
      relatedSlugs: ["case-converter", "json-formatter", "markdown-preview"],
      content: {
        intro:
          "CSS and design tools represent color in several formats — HEX for compactness, RGB for direct red/green/blue values, HSL for intuitive hue/saturation/lightness adjustments. This tool converts any one of them into the other two instantly, with a live swatch preview.",
        howItWorks: [
          "Type a color in HEX (#7c3aed), RGB (rgb(124,58,237)), or HSL (hsl(262,83%,58%)) format.",
          "The tool detects the format, parses it, and computes the other two representations.",
          "A swatch preview shows the resulting color so you can confirm it's what you expected.",
        ],
        faq: [
          {
            question: "Does it support alpha/transparency values?",
            answer:
              "The current version parses the color channels (RGB/HSL) but doesn't factor in alpha — paste the rgba()/hsla() form and it'll read the first three values.",
          },
          {
            question: "Why would I use HSL instead of RGB?",
            answer:
              "HSL separates hue from lightness and saturation, making it much easier to create consistent color palettes — e.g. keeping hue fixed while adjusting lightness for a shade scale.",
          },
        ],
      },
    },
  },
  {
    Component: LoremIpsumGenerator,
    meta: {
      slug: "lorem-ipsum-generator",
      name: "Lorem Ipsum Generator",
      shortDescription: "Generate placeholder text by paragraphs, sentences, or words.",
      category: "generators",
      keywords: ["lorem ipsum generator", "placeholder text generator", "dummy text"],
      relatedSlugs: ["markdown-preview", "case-converter", "uuid-generator"],
      content: {
        intro:
          "Lorem Ipsum is scrambled Latin text that's been used as placeholder copy in design and publishing since the 1500s, prized for looking like real text without being distractingly readable. This tool generates it in bulk for mockups, wireframes, and testing layouts.",
        howItWorks: [
          "Choose whether you want paragraphs, sentences, or individual words.",
          "Set how many you need and click Regenerate for a new random batch.",
          "Copy the result directly into your design tool or codebase.",
        ],
        faq: [
          {
            question: "Is Lorem Ipsum actual Latin?",
            answer:
              "It's derived from a passage of Cicero's 'De Finibus Bonorum et Malorum' from 45 BC, scrambled and altered over centuries of use as filler text — it's not grammatically correct or meaningful Latin anymore.",
          },
        ],
      },
    },
  },
];

export function getToolBySlug(slug: string) {
  return TOOLS.find((t) => t.meta.slug === slug);
}

export function getRelatedTools(entry: ToolEntry) {
  return entry.meta.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolEntry => Boolean(t));
}

export function getToolsByCategory(category: string) {
  return TOOLS.filter((t) => t.meta.category === category);
}
