export interface TimelineMilestone {
  id: string;
  period: string;
  yearLabel: string;
  title: string;
  subtitle: string;
  status: 'ongoing' | 'completed' | 'foundation';
  overlapNote?: string;
  summary: string;
  details: string[];
  tags: string[];
  privacyNote?: string;
}

export interface OssContribution {
  repo: string;
  url: string;
  summary: string;
  area: string;
  prNumber?: string;
  status: 'Verified candidate' | 'Merged (verify in PR)' | 'Open (verify in PR)';
  notes: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  statusLabel: string;
  shortDescription: string;
  contribution: string;
  stack: string[];
  architectureNotes: string[];
  caveat: string;
  repoUrl?: string;
  diagramType: 'nestjs' | 'sar' | 'fullstack' | 'ldct';
}

export interface SkillGroup {
  category: string;
  items: { name: string; status?: 'verified' | 'editable' }[];
}

export const SITE_CONFIG = {
  name: 'Sagar Maheshwari',
  institution: 'IIIT Raichur',
  graduation: '2028',
  yearOfStudy: 'Third-year undergraduate',
  githubUrl: 'https://github.com/sagar-18-07-2006',
  // Editable placeholders — replace with verified URLs before publishing
  linkedinUrl: 'https://www.linkedin.com/in/sagar-maheshwari-27665b335/',
  linkedinVerified: true,
  contactEmail: 'sagarmaheshwari650@gmail.com',
  emailVerified: true, // Found in existing LICENSE.md; confirm preferred public contact address
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: '2024-beginning',
    period: '2024',
    yearLabel: '2024',
    title: 'The Beginning',
    subtitle: 'Foundations in Engineering & Programming',
    status: 'foundation',
    summary:
      'Early undergraduate coursework and first steps into programming, tooling, and how software is structured.',
    details: [
      'Built initial habits around reading documentation, writing small utilities, and debugging.',
      'Broad foundation phase — intentionally kept concise until additional records are confirmed.',
    ],
    tags: ['Foundations', 'Programming'],
  },
  {
    id: 'iiit-website-team',
    period: 'January 2025 — Present',
    yearLabel: 'Jan 2025',
    title: 'IIIT Raichur · Website Team',
    subtitle: 'Institutional Web Development & Maintenance',
    status: 'ongoing',
    summary:
      'Maintaining and updating the institute web presence with practical attention to reliability, content accuracy, and structure.',
    details: [
      'Ongoing website development and maintenance for IIIT Raichur.',
      'Jekyll-based updates, announcements, and structural improvements.',
      'Collaborative coordination across institutional content requirements.',
    ],
    tags: ['Jekyll', 'Web Maintenance', 'Institutional'],
    privacyNote:
      'Repository is private; internal URLs, source code, and screenshots are intentionally omitted.',
  },
  {
    id: 'dsa-cp',
    period: 'June 2026 — Present',
    yearLabel: 'Jun 2026',
    title: 'DSA & Competitive Programming',
    subtitle: 'Algorithmic Problem Solving',
    status: 'ongoing',
    overlapNote: 'Overlaps with institutional web work, open-source sprints, and later research exploration.',
    summary:
      'Structured practice in data structures, graph/DP reasoning, and timed contest execution.',
    details: [
      'LeetCode rating: 1809 (~320 problems solved, subject to live profile sync).',
      'Codeforces rating: 1335.',
      'Focused on complexity trade-offs, edge cases, and clean implementation under constraints.',
    ],
    tags: ['LeetCode 1809', 'Codeforces 1335', 'Algorithms'],
  },
  {
    id: 'ecsoc-oss',
    period: 'July 2026 — September 2026',
    yearLabel: 'Jul–Sep 2026',
    title: 'ECSoc · Open Source',
    subtitle: 'External Repositories & Contribution Workflows',
    status: 'completed',
    overlapNote: 'Completed in September 2026; did not continue past this window.',
    summary:
      'Contributed across external repositories through pull requests, setup scripts, tests, and technical documentation.',
    details: [
      'Adapted to unfamiliar codebases, issue scopes, and maintainer review cycles.',
      'Authored cross-platform setup workflows, integration guides, and test coverage.',
      'Treated documentation and onboarding ergonomics as first-class engineering work.',
    ],
    tags: ['Open Source', 'PR Workflows', 'Docs & Tests'],
  },
  {
    id: 'ldct-research',
    period: 'September 2026 — December 2026',
    yearLabel: 'Sep–Dec 2026',
    title: 'LDCT Research · Low-Dose CT Reconstruction',
    subtitle: 'Exploratory Medical Imaging Study',
    status: 'completed',
    overlapNote: 'Completed exploratory window (Sep–Dec 2026); not claimed as ongoing or primary specialization.',
    summary:
      'Explored neural reconstruction architectures and perceptual/structural quality metrics for low-dose computed tomography.',
    details: [
      'Studied RED-CNN, EDCNN, and DnCNN formulations.',
      'Evaluated SSIM and reconstruction loss trade-offs.',
      'Documented findings as an exploratory research effort alongside core software engineering.',
    ],
    tags: ['RED-CNN', 'EDCNN', 'DnCNN', 'SSIM'],
  },
  {
    id: 'building-whats-next',
    period: 'December 2026 — Present',
    yearLabel: 'Dec 2026',
    title: "Building What's Next",
    subtitle: 'Backend Systems, Practical Software & Applied AI',
    status: 'ongoing',
    summary:
      'Consolidating backend architecture skills, shipping dependable projects, and selectively applying AI where it earns its complexity.',
    details: [
      'Prioritizing clean API boundaries, data modeling, and maintainable codebases.',
      'Continuing competitive programming and selective open-source participation.',
    ],
    tags: ['Backend', 'Systems', 'Applied AI'],
  },
];

export const OSS_CONTRIBUTIONS: OssContribution[] = [
  {
    repo: 'Facelessism/Cradle',
    url: 'https://github.com/Facelessism/Cradle',
    summary: 'Documentation updates covering Invoice Generator architecture and implementation.',
    area: 'Architecture Docs',
    status: 'Verified candidate',
    notes: 'Verify exact PR number and merge state on GitHub before publishing.',
  },
  {
    repo: 'SatyamPandey-07/WorkSphere',
    url: 'https://github.com/SatyamPandey-07/WorkSphere',
    summary: 'WebAssembly integration guide tailored for Next.js App Router workflows.',
    area: 'WASM / Next.js Docs',
    status: 'Verified candidate',
    notes: 'Contributor handle sagar-18-07-2006 surfaced in repository search.',
  },
  {
    repo: 'Yukta062006/CropWise-AI-Copilot',
    url: 'https://github.com/Yukta062006/CropWise-AI-Copilot',
    summary: 'Cross-platform installation scripts and local setup documentation.',
    area: 'DX & Tooling',
    status: 'Verified candidate',
    notes: 'Confirm PR link and merged status directly.',
  },
  {
    repo: 'shubhushubhu99/scanX',
    url: 'https://github.com/shubhushubhu99/scanX',
    summary: 'Setup script and virtual environment workflow improvements.',
    area: 'Environment Setup',
    status: 'Verified candidate',
    notes: 'Confirm PR link and merged status directly.',
  },
  {
    repo: 'Krishnx21/CertiVault',
    url: 'https://github.com/Krishnx21/CertiVault',
    summary: 'Linux and macOS setup script for reproducible local onboarding.',
    area: 'Shell / Onboarding',
    status: 'Verified candidate',
    notes: 'Confirm PR link and merged status directly.',
  },
  {
    repo: 'agsaru/Repo2Readme',
    url: 'https://github.com/agsaru/Repo2Readme',
    summary: 'Tests for LocalRepoLoader and UrlRepoLoader.',
    area: 'Test Coverage',
    status: 'Verified candidate',
    notes: 'Confirm PR link and merged status directly.',
  },
  {
    repo: 'anshul23102/sentinel',
    url: 'https://github.com/anshul23102/sentinel',
    summary: 'Setup scripts for streamlining initial project configuration.',
    area: 'Tooling',
    status: 'Verified candidate',
    notes: 'Confirm PR link and merged status directly.',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'mathclub-backend',
    title: 'MathClub Backend',
    category: 'Backend Architecture',
    statusLabel: 'Rebuild / API',
    shortDescription:
      'Backend rebuild in NestJS backed by MongoDB Atlas, structured around admin authentication, modular endpoints, and Swagger documentation at /api.',
    contribution:
      'API architecture, authentication flow, MongoDB Atlas integration, and OpenAPI/Swagger contract clarity for a small admin team.',
    stack: ['NestJS', 'TypeScript', 'MongoDB Atlas', 'Auth', 'Swagger (/api)'],
    architectureNotes: [
      'Separates controller validation, service logic, and persistence boundaries for small-team maintainability.',
      'Exposes interactive API documentation at /api to reduce integration friction.',
      'Scoped honestly: no unverified production user counts or uptime claims.',
    ],
    caveat: 'Deployment metrics and active user counts are omitted until verified.',
    repoUrl: 'https://github.com/sagar-18-07-2006',
    diagramType: 'nestjs',
  },
  {
    id: 'bengaluru-flood-mapping',
    title: 'Bengaluru Flood Mapping',
    category: 'Geospatial Prototype',
    statusLabel: 'Research Prototype',
    shortDescription:
      'Geospatial flood-mapping pipeline combining Sentinel-1 SAR backscatter change analysis, DEM terrain derivatives, and OpenStreetMap infrastructure layers.',
    contribution:
      'SAR preprocessing, terrain analysis (flow accumulation, HAND, TWI), and infrastructure exposure overlays.',
    stack: ['Python', 'Rasterio', 'GeoPandas', 'Shapely', 'WhiteboxTools', 'Sentinel-1 SAR', 'OSM'],
    architectureNotes: [
      'Computes hydrological terrain indices (flow accumulation, HAND, TWI) from DEM inputs.',
      'Cross-references inundation masks against OpenStreetMap features for exposure inspection.',
      'Deterministic geospatial pipeline — not an AI flood prediction model.',
    ],
    caveat: 'Prototype only; not an AI-based forecasting system.',
    repoUrl: 'https://github.com/sagar-18-07-2006',
    diagramType: 'sar',
  },
  {
    id: 'kickbegin',
    title: 'KickBegin',
    category: 'Full-Stack & CI/CD',
    statusLabel: 'Project',
    shortDescription:
      'Software project pairing a PostgreSQL-backed service layer with frontend integration, automated testing, and CI/CD delivery workflows.',
    contribution:
      'Backend/frontend integration, relational schema work, and CI/CD pipeline checks.',
    stack: ['PostgreSQL', 'Backend API', 'Frontend', 'CI/CD', 'Testing'],
    architectureNotes: [
      'Structured around repeatable build, test, and deployment automation.',
      'Inspect repository commit history before attaching specific release claims.',
    ],
    caveat: 'Add direct repository URL and verified release notes prior to public launch.',
    repoUrl: 'https://github.com/sagar-18-07-2006',
    diagramType: 'fullstack',
  },
  {
    id: 'ldct-reconstruction',
    title: 'LDCT Reconstruction',
    category: 'Exploratory Imaging',
    statusLabel: 'Sep–Dec 2026 Study',
    shortDescription:
      'Exploratory Python investigation into low-dose CT image reconstruction comparing RED-CNN, EDCNN, and DnCNN under SSIM and loss formulations.',
    contribution:
      'Model experimentation, reconstruction pipeline setup, and structural quality evaluation.',
    stack: ['Python', 'Deep Learning', 'RED-CNN', 'EDCNN', 'DnCNN', 'SSIM'],
    architectureNotes: [
      'Kept distinct from the timeline milestone card to separate codebase artifacts from chronology.',
      'Focuses on denoising trade-offs without claiming clinical readiness or benchmark records.',
    ],
    caveat: 'Exploratory study; no synthetic accuracy or clinical claims.',
    repoUrl: 'https://github.com/sagar-18-07-2006',
    diagramType: 'ldct',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: [
      { name: 'C', status: 'verified' },
      { name: 'C++', status: 'verified' },
      { name: 'Python', status: 'verified' },
      { name: 'JavaScript', status: 'verified' },
      { name: 'TypeScript', status: 'verified' },
    ],
  },
  {
    category: 'Backend & Web',
    items: [
      { name: 'Node.js', status: 'verified' },
      { name: 'NestJS', status: 'verified' },
      { name: 'REST APIs', status: 'verified' },
      { name: 'React', status: 'verified' },
      { name: 'HTML', status: 'verified' },
      { name: 'CSS', status: 'verified' },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'PostgreSQL', status: 'verified' },
      { name: 'MongoDB', status: 'verified' },
      { name: 'MySQL', status: 'verified' },
    ],
  },
  {
    category: 'Data & Applied AI',
    items: [
      { name: 'NumPy', status: 'verified' },
      { name: 'Pandas', status: 'verified' },
      { name: 'Matplotlib', status: 'verified' },
      { name: 'Scikit-learn', status: 'verified' },
      { name: 'Image Reconstruction', status: 'verified' },
    ],
  },
  {
    category: 'Tools & Workflow',
    items: [
      { name: 'Git', status: 'verified' },
      { name: 'GitHub', status: 'verified' },
      { name: 'Linux', status: 'verified' },
      { name: 'Docker', status: 'editable' },
      { name: 'Swagger', status: 'verified' },
    ],
  },
];
