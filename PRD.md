# Planning Guide

A modern blog platform showcasing security research, vulnerability disclosures, and exploit analyses by @locus-x64, designed to communicate complex technical findings in an engaging and professional manner.

**Experience Qualities**: 
1. **Technical Authority** - The design should convey expertise and credibility through clean typography and structured content presentation
2. **Accessible Complexity** - Complex security concepts should be presented in digestible formats with clear visual hierarchy and code highlighting
3. **Edge and Precision** - Sharp, modern aesthetics that reflect the cutting-edge nature of security research with precise interactions and refined details

**Complexity Level**: Light Application (multiple features with basic state)
This is a content showcase with interactive elements like filtering, search, and reading progress tracking, but doesn't require complex multi-view state management beyond basic routing simulation.

## Essential Features

### Blog Post Listing
- **Functionality**: Display all blog posts with title, date, excerpt, tags, and reading time
- **Purpose**: Provides an overview of all published research and allows users to browse topics
- **Trigger**: Initial page load or navigation to home view
- **Progression**: Page loads → Posts render in grid/list → User scrolls through posts → Filters by tag/search → Selects post to read
- **Success criteria**: Posts load within 1 second, tags are clickable filters, search works on title/content

### Individual Post Reading
- **Functionality**: Full post view with markdown rendering, code syntax highlighting, and metadata
- **Purpose**: Primary content consumption interface for detailed security research
- **Trigger**: User clicks on a post from the listing
- **Progression**: Click post → Transition to full view → Content renders with proper formatting → User reads/scrolls → Returns to listing
- **Success criteria**: Code blocks are syntax highlighted, images load properly, back navigation works smoothly

### Tag-Based Filtering
- **Functionality**: Filter posts by security research categories (exploits, vulnerabilities, tools, etc.)
- **Purpose**: Helps users find specific types of research or topics of interest
- **Trigger**: User clicks a tag badge on any post or in a filter bar
- **Progression**: Click tag → Posts filter instantly → Active tag is highlighted → Click again or clear to reset
- **Success criteria**: Filtering happens instantly without page reload, multiple tags can be active

### Search Functionality
- **Functionality**: Real-time search through post titles and content
- **Purpose**: Quick access to specific topics or research areas
- **Trigger**: User types in search input
- **Progression**: Type in search → Results filter in real-time → Empty state shows if no matches → Clear search to reset
- **Success criteria**: Search responds within 100ms, matches titles and excerpts, shows result count

### About/Profile Section
- **Functionality**: Brief bio section with social links and professional information
- **Purpose**: Establishes credibility and provides contact/follow options
- **Trigger**: Visible on main page or accessible via navigation
- **Progression**: User sees profile → Reads bio → Clicks social links to external profiles
- **Success criteria**: Links open in new tabs, GitHub/Twitter handles are correct, avatar loads

## Edge Case Handling

- **No Posts Match Filter**: Display empty state with clear message "No posts found for [tag]" and option to clear filters
- **Long Code Blocks**: Implement horizontal scroll with visible scrollbar, line numbers for reference
- **Missing Images**: Show placeholder with broken image icon and alt text
- **Very Long Titles**: Truncate with ellipsis after 2 lines, show full title on hover
- **Mobile Navigation**: Collapse navigation to hamburger menu, ensure touch targets are 44px minimum
- **Search with No Results**: Show "No results found for '[query]'" with suggestion to try different terms

## Design Direction

The design should evoke feelings of precision, technical sophistication, and underground hacker culture with a modern professional twist. Think terminal aesthetics meets contemporary design systems - monospace fonts for technical content, sharp contrasts, subtle grid patterns suggesting system architecture, and a color scheme inspired by cybersecurity tools and command-line interfaces. The overall feel should be focused, deliberate, and cutting-edge without being overly dark or cliché.

## Color Selection

A sophisticated dark-leaning palette with high contrast and terminal-inspired accents, balanced with professional readability.

- **Primary Color**: Deep charcoal (`oklch(0.18 0.01 270)`) - Conveys technical depth and sophistication, used for main backgrounds
- **Secondary Colors**: 
  - Slate gray (`oklch(0.25 0.01 270)`) for elevated surfaces like cards and code blocks
  - Lighter slate (`oklch(0.35 0.01 270)`) for hover states and subtle emphasis
- **Accent Color**: Electric cyan (`oklch(0.75 0.15 195)`) - Sharp, attention-grabbing highlight for CTAs, links, and active states, reminiscent of terminal prompts
- **Foreground/Background Pairings**: 
  - Primary background (`oklch(0.18 0.01 270)`): Light gray text (`oklch(0.92 0.01 270)`) - Ratio 11.8:1 ✓
  - Secondary background (`oklch(0.25 0.01 270)`): Light gray text (`oklch(0.92 0.01 270)`) - Ratio 9.5:1 ✓
  - Accent (`oklch(0.75 0.15 195)`): Dark text (`oklch(0.18 0.01 270)`) - Ratio 7.2:1 ✓
  - Code blocks (`oklch(0.15 0.01 270)`): Cyan accent for keywords (`oklch(0.75 0.15 195)`) - Ratio 13.5:1 ✓

## Font Selection

Typography should balance technical precision with readability, using monospace for code/technical elements and a clean geometric sans for body content to create a modern, focused reading experience.

- **Typographic Hierarchy**: 
  - H1 (Page Title): Space Grotesk Bold/40px/tight tracking/-0.02em
  - H2 (Post Titles): Space Grotesk SemiBold/28px/tight tracking/-0.01em
  - H3 (Section Headers): Space Grotesk Medium/20px/normal tracking
  - Body (Post Content): Inter Regular/16px/relaxed leading/1.7
  - Code Inline: JetBrains Mono Regular/14px/normal leading
  - Code Blocks: JetBrains Mono Regular/14px/relaxed leading/1.6
  - Tags/Meta: Inter Medium/13px/normal tracking/0.01em uppercase
  - Timestamps: Inter Regular/14px/muted color

## Animations

Animations should feel precise and technical, using sharp easing functions that suggest calculated motion rather than organic flow. Quick, snappy transitions (150-250ms) for interactive elements like buttons and filters. Subtle hover effects that reveal additional information or highlight interactive areas. When transitioning between list and detail views, use a fast fade combined with slight vertical movement to maintain spatial context. Avoid bouncy or elastic effects - prefer cubic-bezier curves that accelerate quickly and decelerate with precision.

## Component Selection

- **Components**: 
  - `Card` for post listings with custom hover effects and border treatments
  - `Badge` for tags with custom colors and interactive states
  - `Input` for search with icon integration using Phosphor icons
  - `Button` for CTAs with accent color variants
  - `Separator` for visual section breaks
  - `ScrollArea` for long code blocks and content areas
  - `Avatar` for profile image with fallback
  - `Tooltip` for truncated text and additional context
  
- **Customizations**: 
  - Custom post card component with gradient borders that intensify on hover
  - Syntax-highlighted code block component using a custom dark theme
  - Tag cloud component with interactive filtering
  - Header component with sticky positioning and subtle backdrop blur
  
- **States**: 
  - Buttons: Default (accent bg), Hover (brighter accent with subtle glow), Active (slightly depressed with darker shade), Focus (accent ring)
  - Tags: Default (muted bg/accent text), Hover (accent bg/dark text), Active/Selected (accent bg with checkmark or darker outline)
  - Search input: Default (subtle border), Focus (accent border with glow), Filled (maintain focus style)
  - Post cards: Default (subtle border), Hover (accent border glow, slight elevation, gradient overlay)
  
- **Icon Selection**: 
  - `MagnifyingGlass` for search
  - `Tag` for category/tag indication
  - `Clock` for reading time
  - `CalendarBlank` for post dates
  - `ArrowLeft` for back navigation
  - `GithubLogo`, `TwitterLogo`, `LinkedinLogo` for social links
  - `Shield` or `LockKey` for security-related indicators
  - `Code` for code snippet indicators
  - `X` for clearing search/filters
  
- **Spacing**: 
  - Container padding: `px-6 md:px-8 lg:px-12`
  - Card padding: `p-6`
  - Section gaps: `gap-12 md:gap-16`
  - Post grid: `gap-6`
  - Content max-width: `max-w-4xl` for readability
  - Inline elements: `gap-2`
  
- **Mobile**: 
  - Single column post grid on mobile (`grid-cols-1`), 2 columns on tablet (`md:grid-cols-2`), 3 on desktop (`lg:grid-cols-3`)
  - Sticky header collapses to smaller height on mobile with hamburger menu if needed
  - Search bar becomes full-width on mobile with larger touch target
  - Post detail view uses full viewport width with contained content area
  - Font sizes reduce by 10-15% on mobile (H1: 32px, H2: 24px, Body: 15px)
  - Tag filters switch to horizontal scroll on mobile rather than wrapping
