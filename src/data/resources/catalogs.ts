import type {
  Resource,
  ResourceCatalog,
  ResourceSection,
  ResourceTopicOption,
} from '../../types/resources.ts';
import { aiResources } from './ai.ts';
import { codingResources } from './coding-with-agents.ts';
import {
  aiCuration,
  cloudCuration,
  codingCuration,
  productCuration,
  securityCuration,
} from './curation.ts';
import { googleCloudResources } from './google-cloud.ts';
import { productResources } from './product-decisions.ts';
import { resourceSections } from './sections.ts';
import { securityResources } from './security.ts';

const codingTopicOptions = [
  { slug: 'prompting-orchestration', label: 'Prompting & orchestration' },
  { slug: 'context-memory', label: 'Context & memory' },
  { slug: 'tools-harnesses', label: 'Tools & harnesses' },
  { slug: 'review-verification', label: 'Review & verification' },
  {
    slug: 'architecture-maintainability',
    label: 'Architecture & maintainability',
  },
  { slug: 'collaboration-teams', label: 'Collaboration & teams' },
  { slug: 'safety-permissions', label: 'Safety & permissions' },
  { slug: 'open-source-ecosystem', label: 'Open source ecosystem' },
  { slug: 'models-evaluation', label: 'Models & evaluation' },
  { slug: 'business-adoption', label: 'Business & adoption' },
] as const satisfies readonly ResourceTopicOption[];

const cloudSections = [
  {
    key: 'foundations-platform',
    label: 'Foundations & Platform',
    description:
      'Core cloud concepts, provider services, resource organization, and platform choices.',
    routeSlug: 'foundations-platform',
  },
  {
    key: 'applications-serverless',
    label: 'Applications & Serverless',
    description:
      'Application platforms, serverless systems, delivery workflows, and runtime design.',
    routeSlug: 'applications-serverless',
  },
  {
    key: 'data-messaging',
    label: 'Data & Messaging',
    description:
      'Storage, databases, analytics, messaging, and event-driven architectures.',
    routeSlug: 'data-messaging',
  },
  {
    key: 'reliability-operations',
    label: 'Reliability & Operations',
    description:
      'Observability, service reliability, incident readiness, and production operations.',
    routeSlug: 'reliability-operations',
  },
  {
    key: 'architecture-case-studies',
    label: 'Architecture & Case Studies',
    description:
      'Reference architectures, system trade-offs, migrations, and real-world case studies.',
    routeSlug: 'architecture-case-studies',
  },
  {
    key: 'cost-governance',
    label: 'Cost & Governance',
    description:
      'FinOps, billing, resource governance, quotas, and cost-aware architecture.',
    routeSlug: 'cost-governance',
  },
  {
    key: 'security',
    label: 'Cloud Security',
    description:
      'Identity, data protection, threat detection, platform security, and compliance in cloud environments.',
    routeSlug: 'security',
  },
] as const satisfies readonly ResourceSection[];

const cloudTopicOptions = [
  { slug: 'gcp', label: 'Google Cloud' },
  { slug: 'architecture', label: 'Architecture' },
  { slug: 'serverless', label: 'Serverless' },
  { slug: 'data-messaging', label: 'Data & messaging' },
  { slug: 'reliability', label: 'Reliability' },
  { slug: 'observability', label: 'Observability' },
  { slug: 'finops', label: 'FinOps' },
  { slug: 'cloud-security', label: 'Cloud security' },
] as const satisfies readonly ResourceTopicOption[];

const securitySections = [
  {
    key: 'cloud-security',
    label: 'Cloud Security',
    description:
      'Security architecture, controls, and operations for cloud workloads and platforms.',
    routeSlug: 'cloud-security',
  },
  {
    key: 'identity-access',
    label: 'Identity & Access',
    description:
      'Identity systems, authentication, authorization, service accounts, and least privilege.',
    routeSlug: 'identity-access',
  },
  {
    key: 'data-protection',
    label: 'Data Protection',
    description:
      'Data classification, encryption, privacy, secrets, and sensitive-data controls.',
    routeSlug: 'data-protection',
  },
  {
    key: 'threat-detection-response',
    label: 'Threat Detection & Response',
    description:
      'Security monitoring, detection engineering, investigation, and incident response.',
    routeSlug: 'threat-detection-response',
  },
  {
    key: 'application-platform',
    label: 'Application & Platform Security',
    description:
      'Secure software, workloads, networks, infrastructure, and delivery systems.',
    routeSlug: 'application-platform',
  },
  {
    key: 'governance-compliance',
    label: 'Governance & Compliance',
    description:
      'Security governance, risk management, policy, assurance, and regulatory alignment.',
    routeSlug: 'governance-compliance',
  },
] as const satisfies readonly ResourceSection[];

const securityTopicOptions = [
  { slug: 'gcp', label: 'Google Cloud' },
  { slug: 'cloud-security', label: 'Cloud security' },
  { slug: 'identity-access', label: 'Identity & access' },
  { slug: 'data-protection', label: 'Data protection' },
  { slug: 'threat-detection', label: 'Threat detection' },
  { slug: 'application-security', label: 'Application security' },
  { slug: 'governance-compliance', label: 'Governance & compliance' },
  { slug: 'safety-permissions', label: 'Safety & permissions' },
  { slug: 'models-evaluation', label: 'Models & evaluation' },
  { slug: 'tools-harnesses', label: 'Tools & harnesses' },
] as const satisfies readonly ResourceTopicOption[];

export const resources: Resource[] = [
  ...codingResources,
  ...googleCloudResources,
  ...securityResources,
  ...aiResources,
  ...productResources,
].map(({ primarySection: _primarySection, ...resource }) => resource);

const codingResourceIds = [
  192,
  176,
  173,
  164,
  152,
  153,
  ...codingResources.map((resource) => resource.id),
];

const codingSectionByResourceId = {
  ...Object.fromEntries(
    codingResources.map((resource) => [resource.id, resource.primarySection]),
  ),
  164: 'teams-ecosystem',
  152: 'teams-ecosystem',
  153: 'agent-systems',
  173: 'agent-systems',
  176: 'agent-systems',
  192: 'reliability',
};

const cloudResourceIds = [
  97, 98, 99, 62, 64, 66, 100, 59, 60, 61, 63, 68, 65, 67, 101, 57, 58,
];

const cloudSectionByResourceId = Object.fromEntries(
  googleCloudResources.map((resource) => [
    resource.id,
    resource.primarySection,
  ]),
);

const securityResourceIds = [
  98, 57, 100, 101, 102, 103, 105, 106, 177, 192, 194, 205, 228, 259, 58, 104,
  37,
];

const securitySectionByResourceId = {
  205: 'application-platform',
  194: 'threat-detection-response',
  98: 'cloud-security',
  57: 'cloud-security',
  100: 'identity-access',
  101: 'identity-access',
  ...Object.fromEntries(
    securityResources.map((resource) => [resource.id, resource.primarySection]),
  ),
  58: 'threat-detection-response',
  37: 'threat-detection-response',
};

const aiSections = [
  {
    key: 'concepts-capabilities',
    label: 'Concepts & capabilities',
    description:
      'Model behavior, learning, reasoning, representations, and how capabilities are evaluated.',
    routeSlug: 'concepts-capabilities',
  },
  {
    key: 'economics-industry',
    label: 'Economics & industry',
    description:
      'Compute investment, infrastructure obligations, adoption economics, and AI industry strategy.',
    routeSlug: 'economics-industry',
  },
  {
    key: 'implications-risks',
    label: 'Implications & risks',
    description:
      'AI and work, learning, research, human agency, societal choices, and safety.',
    routeSlug: 'implications-risks',
    featuredSelection: {
      anchor: 'yuval-noah-harari',
      label: 'Yuval Noah Harari — selected talks & interviews',
      description:
        'An editorial selection of standalone talks and interviews on AI, trust, institutions, and human agency—not a single official playlist. These are Harari’s arguments and forecasts, with interviewer counterpoints, rather than independent findings. Some conversations also cover politics and history.',
      resourceIds: [258, 243, 128, 129, 130, 131],
      discoveryLinks: [
        {
          label: 'Official video index',
          href: 'https://www.ynharari.com/category/video/',
        },
        {
          label: 'Official YouTube channel',
          href: 'https://www.youtube.com/@YuvalNoahHarari',
        },
        {
          label:
            'Yuval Addresses Artificial Intelligence — additional playlist',
          href: 'https://www.youtube.com/playlist?list=PLfc2WtGuVPdkfwPMfvU0PNkOYPzDDCBxt',
        },
      ],
    },
  },
] as const satisfies readonly ResourceSection[];

const aiTopicOptions = [
  { slug: 'society-governance', label: 'Society & governance' },
  { slug: 'information-trust', label: 'Information & trust' },
  { slug: 'models-evaluation', label: 'Models & evaluation' },
  { slug: 'business-adoption', label: 'Business & adoption' },
  { slug: 'collaboration-teams', label: 'Collaboration & teams' },
  { slug: 'context-memory', label: 'Context & memory' },
  { slug: 'safety-permissions', label: 'Safety & permissions' },
  { slug: 'open-source-ecosystem', label: 'Open source ecosystem' },
  { slug: 'tools-harnesses', label: 'Tools & harnesses' },
  { slug: 'review-verification', label: 'Review & verification' },
] as const satisfies readonly ResourceTopicOption[];

const aiResourceIds = [
  258, 257, 250, 249, 248, 244, 231, 228, 227, 224, 223, 222, 220, 209, 199,
  191, 183, 179, 176, 175, 173, 171, 164, 159, 158, 153, 152, 151, 150, 146,
  127, 123, 121, 120, 108, 119, 110, 107, 111, 52, 49, 23, 33, 55, 73, 243, 128,
  129, 130, 131, 134, 137,
];

const aiSectionByResourceId = {
  ...Object.fromEntries(
    aiResources.map((resource) => [resource.id, resource.primarySection]),
  ),
  121: 'concepts-capabilities',
  228: 'implications-risks',
  108: 'concepts-capabilities',
  33: 'concepts-capabilities',
  55: 'economics-industry',
  73: 'economics-industry',
  107: 'implications-risks',
  111: 'implications-risks',
  110: 'implications-risks',
};

export const resourceCatalogs: readonly ResourceCatalog[] = [
  {
    slug: 'coding-with-agents',
    title: 'Coding with Agents',
    description:
      'Podcasts, videos, and playlists on coding-agent workflows, harness design, verification, and team practices.',
    indexDescription:
      'Search practical coding-agent workflows, systems, reliability practices, and team experience.',
    sections: resourceSections,
    topicOptions: codingTopicOptions,
    resourceIds: codingResourceIds,
    sectionByResourceId: codingSectionByResourceId,
    ...codingCuration,
  },
  {
    slug: 'cloud',
    title: 'Cloud / GCP',
    description:
      'Cloud architecture, platforms, operations, data systems, cost, and provider-specific practice, beginning with Google Cloud.',
    indexDescription:
      'Build a grounded cloud practice across architecture, services, operations, reliability, and cost.',
    sections: cloudSections,
    topicOptions: cloudTopicOptions,
    resourceIds: cloudResourceIds,
    sectionByResourceId: cloudSectionByResourceId,
    ...cloudCuration,
  },
  {
    slug: 'security',
    title: 'Security',
    description:
      'Security engineering across cloud, applications, identity, data, threat response, governance, and compliance.',
    indexDescription:
      'Study security as its own discipline while retaining links to cloud-specific controls and services.',
    sections: securitySections,
    topicOptions: securityTopicOptions,
    resourceIds: securityResourceIds,
    sectionByResourceId: securitySectionByResourceId,
    ...securityCuration,
  },
  {
    slug: 'ai',
    title: 'AI',
    description:
      'Source-backed resources and commentary on AI concepts, capabilities, economics, industry, and broader implications.',
    indexDescription:
      'Understand AI beyond coding: how models work, what they change, and the economics and risks behind adoption.',
    sections: aiSections,
    topicOptions: aiTopicOptions,
    resourceIds: aiResourceIds,
    sectionByResourceId: aiSectionByResourceId,
    ...aiCuration,
  },
  {
    slug: 'product-decisions',
    title: 'Product & Decision-Making',
    description:
      'Selected resources on product strategy, organizational decisions, expert judgment, and learning from failure for developers and technology leaders.',
    indexDescription:
      'Explore product judgment, leadership, and the decisions that turn technical work into useful products.',
    sections: [
      {
        key: 'judgment-execution',
        label: 'Judgment & Execution',
        description:
          'Product trade-offs, learning from feedback, and giving teams the authority to execute.',
        routeSlug: 'judgment-execution',
      },
    ],
    topicOptions: [
      { slug: 'product-strategy', label: 'Product strategy' },
      { slug: 'decision-making', label: 'Decision-making' },
      { slug: 'leadership', label: 'Leadership' },
    ],
    resourceIds: productResources.map((resource) => resource.id),
    ...productCuration,
    sectionByResourceId: Object.fromEntries(
      productResources.map((resource) => [
        resource.id,
        resource.primarySection,
      ]),
    ),
  },
];

export const validateResourceCatalogs = (
  resourceValues: readonly Resource[],
  catalogValues: readonly ResourceCatalog[],
): void => {
  const resourceIds = resourceValues.map((resource) => resource.id);
  if (new Set(resourceIds).size !== resourceIds.length) {
    throw new Error('Canonical resource IDs must be unique');
  }

  const knownResourceIds = new Set(resourceIds);
  const catalogSlugs = catalogValues.map((catalog) => catalog.slug);
  if (new Set(catalogSlugs).size !== catalogSlugs.length) {
    throw new Error('Resource catalog slugs must be unique');
  }

  for (const catalog of catalogValues) {
    const prefix = `Resource catalog ${catalog.slug}`;
    const sectionKeys = catalog.sections.map((section) => section.key);
    const sectionSlugs = catalog.sections.map((section) => section.routeSlug);
    const topicSlugs = catalog.topicOptions.map((topic) => topic.slug);

    if (new Set(sectionKeys).size !== sectionKeys.length) {
      throw new Error(`${prefix} section keys must be unique`);
    }
    if (new Set(sectionSlugs).size !== sectionSlugs.length) {
      throw new Error(`${prefix} section route slugs must be unique`);
    }
    if (new Set(topicSlugs).size !== topicSlugs.length) {
      throw new Error(`${prefix} topic slugs must be unique`);
    }
    if (new Set(catalog.resourceIds).size !== catalog.resourceIds.length) {
      throw new Error(`${prefix} resource IDs must be unique`);
    }

    const knownSectionKeys = new Set(sectionKeys);
    const knownTopicSlugs = new Set(topicSlugs);
    for (const resourceId of catalog.resourceIds) {
      if (!knownResourceIds.has(resourceId)) {
        throw new Error(
          `${prefix} references unknown resource ID ${resourceId}`,
        );
      }
      const sectionKey = catalog.sectionByResourceId[resourceId];
      if (!knownSectionKeys.has(sectionKey)) {
        throw new Error(
          `${prefix} resource ID ${resourceId} has unknown section ${String(sectionKey)}`,
        );
      }
      const resource = resourceValues.find((entry) => entry.id === resourceId);
      const unknownTopic = resource?.topics.find(
        (topic) => !knownTopicSlugs.has(topic),
      );
      if (unknownTopic) {
        throw new Error(
          `${prefix} resource ID ${resourceId} has unknown topic ${unknownTopic}`,
        );
      }
    }

    for (const [resourceId, assessment] of Object.entries(
      catalog.assessmentsByResourceId ?? {},
    )) {
      if (!catalog.resourceIds.includes(Number(resourceId))) {
        throw new Error(
          `${prefix} has an assessment for non-member resource ID ${resourceId}`,
        );
      }
      if (
        !assessment ||
        !['essential', 'useful', 'context'].includes(assessment.tier)
      ) {
        throw new Error(
          `${prefix} resource ID ${resourceId} has an invalid assessment tier`,
        );
      }
      if (!assessment.reason.trim()) {
        throw new Error(
          `${prefix} resource ID ${resourceId} must have a nonblank assessment reason`,
        );
      }
    }

    const startHere = catalog.startHere;
    if (startHere) {
      if (!startHere.title.trim() || !startHere.description.trim()) {
        throw new Error(
          `${prefix} start here must have a nonblank title and description`,
        );
      }
      const startIds = startHere.entries.map(({ resourceId }) => resourceId);
      if (!startIds.length || new Set(startIds).size !== startIds.length) {
        throw new Error(
          `${prefix} start here must have nonempty unique resource IDs`,
        );
      }
      for (const entry of startHere.entries) {
        if (!catalog.resourceIds.includes(entry.resourceId)) {
          throw new Error(
            `${prefix} start here references non-member resource ID ${entry.resourceId}`,
          );
        }
        if (!catalog.assessmentsByResourceId?.[entry.resourceId]) {
          throw new Error(
            `${prefix} start here resource ID ${entry.resourceId} must have an assessment`,
          );
        }
        if (!entry.summarySlug.trim() || !entry.audience.trim()) {
          throw new Error(
            `${prefix} start here resource ID ${entry.resourceId} must have a nonblank summary slug and audience`,
          );
        }
      }
    }

    for (const section of catalog.sections) {
      const selection = section.featuredSelection;
      if (!selection) continue;
      if (
        !selection.resourceIds.length ||
        new Set(selection.resourceIds).size !== selection.resourceIds.length
      ) {
        throw new Error(
          `${prefix} selection ${selection.anchor} must have nonempty unique resource IDs`,
        );
      }
      for (const resourceId of selection.resourceIds) {
        if (
          !catalog.resourceIds.includes(resourceId) ||
          catalog.sectionByResourceId[resourceId] !== section.key
        ) {
          throw new Error(
            `${prefix} selection ${selection.anchor} resource ID ${resourceId} must belong to section ${section.key}`,
          );
        }
      }
    }

    for (const resourceId of Object.keys(catalog.sectionByResourceId).map(
      Number,
    )) {
      if (!catalog.resourceIds.includes(resourceId)) {
        throw new Error(
          `${prefix} has a section for non-member resource ID ${resourceId}`,
        );
      }
    }
  }
};

validateResourceCatalogs(resources, resourceCatalogs);

const resourceById = new Map(
  resources.map((resource) => [resource.id, resource]),
);

export const getCatalogResources = (
  catalog: ResourceCatalog,
  sectionKey?: string,
): Resource[] =>
  catalog.resourceIds
    .filter(
      (resourceId) =>
        sectionKey === undefined ||
        catalog.sectionByResourceId[resourceId] === sectionKey,
    )
    .map((resourceId) => {
      const resource = resourceById.get(resourceId);
      if (!resource) {
        throw new Error(
          `Resource catalog ${catalog.slug} references unknown resource ID ${resourceId}`,
        );
      }
      return resource;
    });

export const getResourceCatalog = (slug: string): ResourceCatalog | undefined =>
  resourceCatalogs.find((catalog) => catalog.slug === slug);
