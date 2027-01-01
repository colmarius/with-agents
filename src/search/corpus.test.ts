import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { resourceCatalogs, resources } from '../data/resources/catalogs.ts';
import { extractDocument } from './build.ts';
import { validatePayload } from './documents.ts';
import { createSearch } from './engine.ts';

// Run npm test after npm run build to exercise the real production artifact.
test('built corpus covers source-owned summaries, metadata, ranking and catalog ownership', {
  skip:
    !existsSync('dist/search/documents.json') &&
    'Run npm run build first for production-corpus coverage',
}, async () => {
  const { documents } = validatePayload(
    JSON.parse(readFileSync('dist/search/documents.json', 'utf8')),
  );
  const byUrl = new Map(documents.map((document) => [document.url, document]));
  const engine = await createSearch(documents);
  assert.deepEqual(
    documents
      .filter((document) => document.url.startsWith('/recent'))
      .map((document) => document.url),
    ['/recent'],
    'Only the recent archive introduction belongs in site search',
  );
  const additionDates = new Map<string, string | null>();
  for (const file of [
    'dist/recent/index.html',
    ...globSync('dist/recent/page/*/index.html'),
  ]) {
    const { document } = parseHTML(readFileSync(file, 'utf8'));
    for (const row of document.querySelectorAll('[data-addition-key]')) {
      const key = row.getAttribute('data-addition-key');
      assert.ok(key);
      assert.ok(!additionDates.has(key), `Repeated archive entry: ${key}`);
      additionDates.set(
        key,
        row
          .closest('section')
          ?.querySelector('time')
          ?.getAttribute('datetime') ?? null,
      );
    }
  }
  for (const resource of resources) {
    if (resource.addedDate) {
      assert.equal(
        additionDates.get(`resource:${resource.id}`),
        resource.addedDate,
        `Standalone resource date: ${resource.id}`,
      );
    }
  }
  // Evidence: ef4e761 lists the draft; 081c758 publishes the later-renamed
  // article; 69acdf1 adds Pi before its October collection consolidation.
  for (const [key, date] of [
    ['post:durable-context-coding-agents', '2026-06-28'],
    ['post:right-sized-threads-durable-state', '2026-06-28'],
    [
      'summary:coding-with-agents/building-pi-and-what-makes-self-modifying-software-so-fascinating',
      '2026-06-27',
    ],
  ]) {
    assert.equal(
      additionDates.get(key),
      date,
      `Preserve first public date: ${key}`,
    );
  }
  const { document: recent } = parseHTML(
    readFileSync('dist/recent/index.html', 'utf8'),
  );
  const before = extractDocument(
    recent.toString(),
    '/recent',
    'https://with-agents.dev',
  )?.body;
  recent.querySelectorAll('[data-addition-key], article').forEach((node) => {
    node.remove();
  });
  assert.equal(
    extractDocument(recent.toString(), '/recent', 'https://with-agents.dev')
      ?.body,
    before,
    'Timeline entries must not duplicate source search documents',
  );
  for (const url of [
    '/ai',
    '/resources/ai',
    '/resources/ai/concepts-capabilities',
    '/resources/ai/economics-industry',
    '/resources/ai/implications-risks',
  ]) {
    assert.ok(byUrl.has(url), `Missing AI page ${url}`);
  }
  assert.ok(!existsSync('dist/ai/posts/index.html'), 'No empty AI post index');
  for (const [slug, id, section] of [
    ['ais-hidden-debt-problem-explained', 127, 'economics-industry'],
    ['ai-mathematical-results', 123, 'implications-risks'],
    [
      'paul-graham-on-startups-ambition-and-great-founders',
      120,
      'economics-industry',
    ],
    [
      'sam-altman-on-astra-agi-and-the-future-of-openai',
      119,
      'implications-risks',
    ],
    [
      'sam-altman-on-building-openai-betting-on-the-impossible',
      52,
      'economics-industry',
    ],
    [
      'why-ai-models-stop-learning-rich-sutton-khurram-javed',
      49,
      'concepts-capabilities',
    ],
    ['salvatore-sanfilippo-ai-concepts', 23, 'concepts-capabilities'],
  ] as const) {
    const url = `/summaries/coding-with-agents/${slug}`;
    assert.ok(byUrl.has(url), `Preserve legacy summary URL ${url}`);
    const { document } = parseHTML(
      readFileSync(`dist${url}/index.html`, 'utf8'),
    );
    const parent = document.querySelector('nav[aria-label="Parent page"] a');
    assert.equal(
      parent?.getAttribute('href'),
      `/resources/ai/${section}#resource-${id}`,
    );
    assert.match(parent?.textContent ?? '', /Back to AI resources/);
  }
  const { document: sharedSummary } = parseHTML(
    readFileSync(
      'dist/summaries/coding-with-agents/antirez-zip-5-agi-benchmarks/index.html',
      'utf8',
    ),
  );
  assert.equal(
    sharedSummary
      .querySelector('nav[aria-label="Parent page"] a')
      ?.getAttribute('href'),
    '/resources/coding-with-agents/reliability#resource-121',
  );
  assert.equal(
    sharedSummary
      .querySelector('nav[aria-label="Other resource catalogs"] a')
      ?.getAttribute('href'),
    '/resources/ai/concepts-capabilities#resource-121',
  );
  const { document: implications } = parseHTML(
    readFileSync('dist/resources/ai/implications-risks/index.html', 'utf8'),
  );
  const harariSelection = implications.querySelector('#yuval-noah-harari');
  assert.ok(harariSelection);
  assert.ok(harariSelection.hasAttribute('data-search-ignore'));
  assert.match(
    harariSelection.textContent ?? '',
    /not a single official playlist/,
  );
  assert.equal(
    implications.querySelectorAll('div.scroll-mt-24[id^="resource-"]').length,
    25,
  );
  const { document: allAI } = parseHTML(
    readFileSync('dist/resources/ai/index.html', 'utf8'),
  );
  assert.equal(
    allAI.querySelectorAll('div.scroll-mt-24[id^="resource-"]').length,
    52,
  );
  for (const document of [implications, allAI]) {
    assert.deepEqual(
      [...document.querySelectorAll('nav[aria-label="AI collections"] a')].map(
        (a) => a.textContent?.trim(),
      ),
      [
        'All',
        'Concepts & capabilities',
        'Economics & industry',
        'Implications & risks',
      ],
    );
  }
  assert.ok(
    !existsSync('dist/resources/ai/yuval-noah-harari/index.html'),
    'The retired Harari route is no longer published',
  );
  assert.ok(!byUrl.has('/resources/ai/yuval-noah-harari'));
  assert.deepEqual(
    [
      ...harariSelection.querySelectorAll(
        'nav[aria-label="Further discovery — official sources"] a',
      ),
    ].map((link) => link.getAttribute('href')),
    [
      'https://www.ynharari.com/category/video/',
      'https://www.youtube.com/@YuvalNoahHarari',
      'https://www.youtube.com/playlist?list=PLfc2WtGuVPdkfwPMfvU0PNkOYPzDDCBxt',
    ],
  );
  assert.equal(
    harariSelection.querySelectorAll('a[href^="/summaries/"]').length,
    6,
  );
  for (const [id, slug, videoId, publisher] of [
    [243, 'when-your-first-love-is-an-ai', 'kdAD7Wh9L-M', 'Yuval Noah Harari'],
    [
      128,
      'the-next-50-years-humanity-ai-power',
      '_V_ed5fuexA',
      'Yuval Noah Harari',
    ],
    [
      129,
      'ai-has-hacked-the-code-of-human-civilization',
      'hBtVGwuJzpk',
      'Yuval Noah Harari',
    ],
    [
      130,
      'ezra-klein-trump-core-delusion',
      '9NCxS__rtAo',
      'The Ezra Klein Show',
    ],
    [
      131,
      'building-trust-age-of-disinformation',
      't_KKNNeH8jU',
      'Yuval Noah Harari',
    ],
  ]) {
    const url = `/summaries/ai/yuval-noah-harari/${slug}`;
    assert.ok(harariSelection.querySelector(`a[href="${url}/"]`), url);
    assert.ok(byUrl.has(url));
    assert.ok(engine.search('Harari').some((result) => result.url === url));
    const { document } = parseHTML(
      readFileSync(`dist${url}/index.html`, 'utf8'),
    );
    const original = [...document.querySelectorAll('a')].find((a) =>
      a.textContent?.includes('Watch original video'),
    );
    assert.equal(
      original?.getAttribute('href'),
      `https://www.youtube.com/watch?v=${videoId}`,
    );
    assert.ok(
      [...document.querySelectorAll('span')].some(
        (span) => span.textContent === publisher,
      ),
    );
    assert.equal(
      document
        .querySelector('nav[aria-label="Parent page"] a')
        ?.getAttribute('href'),
      `/resources/ai/implications-risks#resource-${id}`,
    );
  }
  const summarySources = globSync('src/content/summaries/**/*.md').map(
    (path) => {
      const source = readFileSync(path, 'utf8');
      const resourceId = Number(source.match(/^resourceId:\s*(\d+)/m)?.[1]);
      return {
        url: path.replace('src/content/', '/').replace(/\.md$/, ''),
        resourceId,
        source,
      };
    },
  );
  // Expectations come from public source files and the canonical manifests,
  // not from the extractor or a captured engine result.
  for (const source of summarySources) {
    const document = byUrl.get(source.url);
    assert.ok(document, `Missing summary ${source.url}`);
    const resource = resources.find(
      (resource) => resource.id === source.resourceId,
    );
    assert.ok(resource);
    assert.equal(document.parentTitle, resource.title);
    const grouped = /^(series|collection):\s*\S/m.test(source.source);
    if (grouped) {
      const addedDate = source.source.match(
        /^addedDate:\s*['"]?(\d{4}-\d{2}-\d{2})/m,
      )?.[1];
      assert.ok(addedDate, source.url);
      assert.equal(
        additionDates.get(`summary:${source.url.replace('/summaries/', '')}`),
        addedDate,
        `Collection child date: ${source.url}`,
      );
    }
    assert.equal(document.description, grouped ? '' : resource.description);
    for (const text of [resource.description, resource.subtitle]) {
      if (!text) continue;
      const normalized = text.replace(/\s+/gu, ' ');
      if (!grouped || !source.source.includes(text))
        assert.equal(document.body.includes(normalized), !grouped, source.url);
    }
    assert.ok(!document.body.includes('Back to Coding with Agents resources'));
    assert.ok(!document.body.includes('Browse 10 summaries'));
  }
  const episodes = summarySources.filter(({ source }) =>
    /^series:\s*"state-of-agentic-coding"/m.test(source),
  );
  assert.ok(episodes.length >= 10, 'The source baseline includes ten episodes');
  const results = engine.search('state of agentic coding');
  assert.ok(
    results
      .slice(0, 5)
      .some(({ url }) => episodes.some((episode) => episode.url === url)),
  );
  for (const episode of episodes)
    assert.ok(
      results.some(({ url }) => url === episode.url),
      episode.url,
    );
  const episodeTen = summarySources.find(({ url }) =>
    url.endsWith('/state-of-agentic-coding-episode-10'),
  );
  assert.ok(episodeTen && !episodeTen.source.includes('monthly conversations'));
  assert.ok(
    !engine
      .search('monthly conversations')
      .some(({ url }) => url === episodeTen.url),
    'Shared series description must not match an individual episode',
  );
  assert.deepEqual(
    engine
      .search('DHH')
      .map(({ url }) => url)
      .sort(),
    [
      '/coding/trends/judgment-and-attention',
      '/summaries/coding-with-agents/antirez-when-code-is-no-longer-yours',
      '/summaries/coding-with-agents/dhh-future-of-programming-ai-agentic-engineering',
      '/summaries/coding-with-agents/dhh-omarchy-the-agent-os',
      '/summaries/coding-with-agents/dhhs-new-way-of-writing-code',
      '/summaries/coding-with-agents/fireship/dhh-has-gone-completely-off-the-rails',
      '/summaries/coding-with-agents/future-of-software-power-of-one-person-dhh-tobi-lutke',
      '/summaries/coding-with-agents/rails-world-2026-opening-keynote-dhh',
      '/summaries/coding-with-agents/tobi-lutke-founders-are-irreplaceable-david-senra',
      '/summaries/coding-with-agents/why-ai-has-dhh-working-16-hour-days',
    ],
  );
  const oauth = summarySources.find(({ url }) =>
    url.endsWith('/rfc-9700-oauth-2-security-bcp'),
  );
  assert.ok(oauth && !/requirements/i.test(oauth.source));
  assert.ok(
    engine
      .search('deployment requirements')
      .some(({ url }) => url === oauth.url),
    'Subtitle-only term remains searchable',
  );
  for (const [query, url] of [
    [
      'Firecracker',
      '/summaries/coding-with-agents/state-of-agentic-coding-episode-10',
    ],
    [
      'raising an agent',
      '/summaries/coding-with-agents/raising-an-agent-episode-9',
    ],
    [
      'Spanner',
      '/summaries/google-cloud/google-cloud-serverless-expeditions/serverless-relational-data-at-scale',
    ],
    ['RFC 9700', '/summaries/security/rfc-9700-oauth-2-security-bcp'],
  ])
    assert.ok(
      engine.search(query).some((document) => document.url === url),
      `${query}: ${url}`,
    );
  assert.deepEqual(engine.search('StAtE OF AGENTIC CODING'), results);
  assert.deepEqual(engine.search('zzzxqvnonexistent'), []);
  assert.deepEqual(engine.search(' '), []);
  for (const resource of resources) {
    const hasSummary = summarySources.some(
      (source) => source.resourceId === resource.id,
    );
    const catalogDocuments = documents.filter(
      ({ url, body }) =>
        url.startsWith('/resources/') &&
        body.includes(resource.description.replace(/\s+/gu, ' ')),
    );
    if (hasSummary) {
      assert.equal(
        catalogDocuments.length,
        0,
        `Summarized card leaked: ${resource.title}`,
      );
    } else {
      const owner = resourceCatalogs.find((catalog) =>
        catalog.resourceIds.includes(resource.id),
      );
      assert.ok(owner);
      const section = owner.sections.find(
        (section) => section.key === owner.sectionByResourceId[resource.id],
      );
      assert.ok(section);
      assert.deepEqual(
        catalogDocuments.map(({ url }) => url),
        [`/resources/${owner.slug}/${section.routeSlug}`],
        resource.title,
      );
    }
  }
  for (const document of documents)
    assert.ok(
      !/\/slides$|^\/404|^\/api\/|^\/youtube\/|^\/transcripts\//.test(
        document.url,
      ),
    );
  for (const path of globSync('src/content/posts/**/*.md')) {
    const source = readFileSync(path, 'utf8');
    const context = source.match(/^context:\s*["']?(\w+)/m)?.[1];
    const slug = path.split('/').at(-1)?.replace(/\.md$/, '');
    if (/^(?:draft|unlisted|noindex):\s*true/m.test(source))
      assert.ok(!byUrl.has(`/${context}/posts/${slug}`), path);
    if (byUrl.has(`/${context}/posts/${slug}`)) {
      const addedDate = source.match(
        /^addedDate:\s*['"]?(\d{4}-\d{2}-\d{2})/m,
      )?.[1];
      assert.ok(addedDate, path);
      assert.equal(additionDates.get(`post:${slug}`), addedDate, path);
    }
  }
});

test('built catalogs preserve cards and search while exposing exact editorial picks', {
  skip:
    !existsSync('dist/search/documents.json') &&
    'Run npm run build first for production-corpus coverage',
}, () => {
  const { documents } = validatePayload(
    JSON.parse(readFileSync('dist/search/documents.json', 'utf8')),
  );
  for (const catalog of resourceCatalogs) {
    for (const section of [undefined, ...catalog.sections]) {
      const route = `/resources/${catalog.slug}${section ? `/${section.routeSlug}` : ''}`;
      const html = readFileSync(`dist${route}/index.html`, 'utf8');
      const { document } = parseHTML(html);
      const startHere = document.querySelector('#start-here');
      if (!section && catalog.startHere) {
        assert.ok(startHere, route);
        assert.ok(startHere.hasAttribute('data-search-ignore'));
        assert.equal(
          startHere.querySelector('h2')?.textContent,
          catalog.startHere.title,
        );
        assert.equal(
          catalog.startHere.title,
          catalog.slug === 'ai' ? 'Selected perspectives' : 'Start here',
        );
        const picks = [...startHere.querySelectorAll('ol > li')];
        assert.deepEqual(
          picks.map((pick) => pick.querySelector('a')?.getAttribute('href')),
          catalog.startHere.entries.map(
            ({ summarySlug }) =>
              `/summaries/${summarySlug.split('/').map(encodeURIComponent).join('/')}/`,
          ),
          route,
        );
        picks.forEach((pick, index) => {
          const configured = catalog.startHere?.entries[index];
          assert.ok(configured);
          const assessment =
            catalog.assessmentsByResourceId?.[configured.resourceId];
          assert.ok(assessment);
          assert.equal(pick.querySelector('p')?.textContent, assessment.reason);
          assert.ok(pick.textContent?.includes(configured.audience));
          const href = pick.querySelector('a')?.getAttribute('href');
          const { document: summary } = parseHTML(
            readFileSync(`dist${href}index.html`, 'utf8'),
          );
          assert.equal(
            pick.querySelector('a')?.textContent,
            summary.querySelector('h1')?.textContent?.trim(),
          );
        });
        assert.ok(startHere.querySelector('a[href="#all-resources"]'));
        assert.ok(document.querySelector('#all-resources #resource-search'));
        if (catalog.slug === 'coding-with-agents') {
          const discoveryOrder = [
            ...document.querySelectorAll('#start-here, details'),
          ];
          const featured = discoveryOrder.findIndex((element) =>
            element
              .querySelector('summary')
              ?.textContent?.includes('Featured practitioners'),
          );
          assert.ok(featured > discoveryOrder.indexOf(startHere));
        }
      } else {
        assert.equal(startHere, null, `No starting panel on ${route}`);
      }

      const expectedIds = catalog.resourceIds.filter(
        (id) => !section || catalog.sectionByResourceId[id] === section.key,
      );
      const cards = [
        ...document.querySelectorAll('div.scroll-mt-24[id^="resource-"]'),
      ];
      assert.deepEqual(
        cards
          .map((card) => Number(card.id.replace('resource-', '')))
          .sort((a, b) => a - b),
        [...expectedIds].sort((a, b) => a - b),
        `Preserve membership and anchors on ${route}`,
      );
      const gradedIds = expectedIds.filter(
        (id) => catalog.assessmentsByResourceId?.[id],
      );
      const legend = document.querySelector('#resource-relevance-legend');
      assert.equal(Boolean(legend), gradedIds.length > 0, route);
      if (legend) {
        assert.ok(legend.hasAttribute('data-search-ignore'));
        assert.match(
          legend.textContent ?? '',
          /not source reliability or freshness/,
        );
        const definitions = legend.nextElementSibling;
        assert.equal(definitions?.tagName, 'DETAILS');
        assert.equal(definitions?.hasAttribute('open'), false);
        assert.ok(definitions?.closest('[data-search-ignore]'));
        assert.match(
          definitions?.textContent ?? '',
          /Source caveats apply at every level/,
        );
      }
      for (const card of cards) {
        const id = Number(card.id.replace('resource-', ''));
        const assessment = catalog.assessmentsByResourceId?.[id];
        const row = card.querySelector('[data-resource-relevance]');
        if (!assessment) {
          assert.equal(row, null, `Ungraded resource ${id} on ${route}`);
          continue;
        }
        assert.ok(row);
        assert.ok(row.hasAttribute('data-search-ignore'));
        assert.equal(
          row.getAttribute('aria-describedby'),
          'resource-relevance-legend',
        );
        assert.equal(
          row.querySelector('span')?.textContent?.toLowerCase(),
          assessment.tier,
        );
        assert.ok(row.textContent?.includes(assessment.reason));
        if (id === 33) {
          assert.equal(
            assessment.tier,
            catalog.slug === 'ai' ? 'essential' : 'useful',
          );
        }
      }
      // Removing editorial chrome must not change the indexed source content.
      document
        .querySelectorAll(
          '#start-here, #resource-relevance-legend, [data-resource-relevance]',
        )
        .forEach((node) => {
          node.remove();
        });
      assert.equal(
        documents.find(({ url }) => url === route)?.body,
        extractDocument(document.toString(), route, 'https://with-agents.dev')
          ?.body,
        `Editorial text must not enter search on ${route}`,
      );
    }
  }
});
