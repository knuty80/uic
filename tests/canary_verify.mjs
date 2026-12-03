import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

const CHEAT_SHEETS = [
    'guides/html/umpire-cheat-sheet.html',
    'guides/html/scorekeeper-cheat-sheet.html',
    'guides/html/coach-gameday-sheet.html'
];

const PUBLIC_FILES = [
    'index.html',
    'coaching_data.js',
    'league_info.example.yaml',
    'README.md',
    'CONTRIBUTING.md',
    ...CHEAT_SHEETS
];

function loadCoachingData() {
    const src = read('coaching_data.js') + '\n;globalThis.__DATA__ = coachingData;';
    const ctx = vm.createContext({ globalThis: {} });
    ctx.globalThis = ctx;
    vm.runInContext(src, ctx);
    return { data: ctx.__DATA__, version: ctx.BACKSTOP_DATA_VERSION };
}

function loadAppSandbox(dataObj, dataVersion = '15.1') {
    const html = read('index.html');
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
    assert.equal(scripts.length, 1, 'Expected exactly 1 inline application <script> block in index.html');

    const storage = new Map();
    const appendedScripts = [];
    let fetchedUrls = [];
    const dummyEl = () => ({
        textContent: '',
        innerHTML: '',
        value: '',
        checked: false,
        src: '',
        style: {},
        classList: { add() {}, remove() {}, toggle() { return false; } },
        setAttribute() {},
        removeAttribute() {},
        appendChild(child) { appendedScripts.push(child); },
        focus() {}
    });

    const sandbox = {
        coachingData: dataObj,
        BACKSTOP_DATA_VERSION: dataVersion,
        __appendedScripts: appendedScripts,
        __fetchedUrls: fetchedUrls,
        Intl,
        JSON,
        String,
        Object,
        Array,
        Set,
        RegExp,
        Boolean,
        Error,
        Date,
        Function,
        encodeURIComponent,
        decodeURIComponent,
        setTimeout: () => 1,
        clearTimeout: () => {},
        console,
        fetch: async (url) => {
            fetchedUrls.push(url);
            return { ok: true, text: async () => read('coaching_data.js') };
        },
        localStorage: {
            getItem: (k) => (storage.has(k) ? storage.get(k) : null),
            setItem: (k, v) => storage.set(k, String(v))
        },
        history: { pushState() {} },
        window: {
            location: { hash: '', pathname: '/index.html', search: '', href: 'http://localhost/index.html' },
            addEventListener() {},
            scrollTo() {},
            marked: { parse: (md) => `<p>${md}</p>` }
        },
        document: {
            head: dummyEl(),
            body: dummyEl(),
            getElementById: () => dummyEl(),
            querySelector: () => ({ scrollTo() {} }),
            createElement: () => dummyEl()
        }
    };
    sandbox.globalThis = sandbox;
    sandbox.window.window = sandbox.window;
    vm.createContext(sandbox);
    vm.runInContext(scripts[0], sandbox);
    return sandbox;
}

test('C-01: Referential Integrity & 4-Pillar Curriculum Completeness', () => {
    const { data } = loadCoachingData();
    const keys = Object.keys(data);
    assert.ok(keys.length >= 72, `Expected at least 72 modules across 4 Pillars, found ${keys.length}`);

    const expectedPillars = new Set([
        "1. UIC Command & Ops",
        "2. Umpire Clinic & Mechanics",
        "3. Coach's Playbook & Drill Lab",
        "4. Parent & Safety Hub"
    ]);
    const seenPillars = new Set();

    for (const [k, mod] of Object.entries(data)) {
        assert.ok(mod.book && expectedPillars.has(mod.book), `Module ${k} has invalid book: ${mod.book}`);
        seenPillars.add(mod.book);
        assert.ok(mod.section && mod.section.length > 3, `Module ${k} missing section`);
        assert.ok(mod.title && mod.title.length > 3, `Module ${k} missing title`);
        assert.ok(Array.isArray(mod.tags) && mod.tags.length > 0, `Module ${k} missing tags array`);
        assert.ok(mod.content && mod.content.length > 180, `Module ${k} content looks stubbed (${mod.content?.length} chars)`);
    }
    assert.equal(seenPillars.size, 4, 'All 4 Pillars must be populated');

    const html = read('index.html');
    const refs = [...html.matchAll(/selectItem\(\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
    assert.ok(refs.length >= 4, 'Expected 4+ dashboard selectItem() hero links');
    for (const ref of refs) {
        assert.ok(data[ref], `Broken selectItem('${ref}') target in index.html`);
    }
});

test('C-02: Natural Numeric Collation (Zero Lexicographical .sort() Bugs)', () => {
    const html = read('index.html');
    assert.doesNotMatch(html, /\.sort\(\s*\)/, 'Bare lexicographical .sort() is prohibited');
    assert.match(html, /new\s+Intl\.Collator\([^)]*numeric:\s*true/, 'Must use Intl.Collator with numeric: true');

    const natural = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' }).compare;
    const sample = ['10. Mental', '2. Practice', '1. Intro', '11. Closing'].sort(natural);
    assert.deepEqual(sample, ['1. Intro', '2. Practice', '10. Mental', '11. Closing']);
});

test('C-03: Scroll Container Reset, Dugout Mobile Drawer & Multi-Page Print Body Fix', () => {
    const html = read('index.html');
    assert.match(html, /mainEl\.scrollTo\(/, 'Must scroll <main> container back to top on navigation');
    assert.match(html, /@media\s*\(max-width:\s*900px\)/, 'Must define <=900px dugout mobile responsive layout');

    const navPos = html.indexOf('<nav id="sidebar"');
    const overlayPos = html.indexOf('id="sidebarOverlay"');
    assert.ok(navPos !== -1 && overlayPos > navPos, 'sidebarOverlay must appear AFTER #sidebar in DOM order');

    const printBlock = html.slice(html.indexOf('@media print'));
    assert.match(printBlock, /html,\s*body\s*\{[\s\S]*?height:\s*auto\s*!important[\s\S]*?overflow:\s*visible\s*!important/, '@media print must reset body height:auto & overflow:visible to prevent Page-1 truncation');
});

test('C-04: Complete Markdown Typography, Table Styles & GFM Callout Transformer', () => {
    const html = read('index.html');
    for (const selector of ['.content-card h2', '.content-card table', '.content-card th', '.content-card td', '.content-card blockquote', '.callout-caution', '.callout-important']) {
        assert.ok(html.includes(selector), `Missing required CSS rule for ${selector}`);
    }
    assert.match(html, /NOTE\|TIP\|IMPORTANT\|WARNING\|CAUTION/, 'Must transform all 5 GFM alert types');
});

test('C-05: XSS Escaping, Volunteer/Platform Conditionals & Built-In YAML Round-Trip', () => {
    const { data, version } = loadCoachingData();
    const app = loadAppSandbox(data, version);

    const escaped = app.escapeHtml('<img src=x onerror=alert(1)> & "quotes"');
    assert.equal(escaped, '&lt;img src=x onerror=alert(1)&gt; &amp; &quot;quotes&quot;');

    app.saveLeagueConfig();
    const sampleMd = `Welcome to {{ league_name }}!\n[[ IF volunteer_mode == 'OFF' ]]PAY: {{ rate_plate }}[[ ENDIF ]][[ IF volunteer_mode == 'ON' ]]PERK: {{ volunteer_perk }}[[ ENDIF ]]`;

    vm.runInContext(`config.league_name = '<script>evil()</script>'; config.volunteer_mode = 'OFF'; config.rate_plate = '$60';`, app);
    const paidOut = app.processTemplateAndMarkdown(sampleMd);
    assert.ok(!paidOut.includes('<script>evil()'), 'XSS payload must be HTML-escaped');
    assert.ok(paidOut.includes('&lt;script&gt;evil()'), 'Escaped league name must render');
    assert.ok(paidOut.includes('PAY:') && !paidOut.includes('PERK:'), 'Volunteer OFF must show PAY and hide PERK');

    vm.runInContext(`config.volunteer_mode = 'ON'; config.volunteer_perk = 'Free Burger';`, app);
    const volOut = app.processTemplateAndMarkdown(sampleMd);
    assert.ok(!volOut.includes('PAY:') && volOut.includes('Free Burger'), 'Volunteer ON must hide PAY and show PERK');

    const exampleYaml = read('league_info.example.yaml');
    const parsed = app.parseSimpleYaml(exampleYaml);
    assert.equal(parsed.league_abbreviation, 'YCLL');
    assert.equal(parsed.assignment_tool, 'RefTown');
    const reserialized = app.serializeSimpleYaml(parsed);
    const reparsed = app.parseSimpleYaml(reserialized);
    assert.equal(reparsed.rate_plate, '$55.00');
});

test('C-06: Google Docs Rich HTML Clipboard & Zero Blocking alert() Calls', () => {
    const html = read('index.html');
    assert.match(html, /new\s+ClipboardItem\(/, 'Must use ClipboardItem for Google Docs rich HTML paste');
    assert.match(html, /'text\/html'/, 'Must write text/html MIME type');
    assert.match(html, /'text\/plain'/, 'Must write text/plain MIME fallback');
    assert.match(html, /execCommand\('copy'\)/, 'Must include file:// execCommand fallback');
    assert.doesNotMatch(html, /\balert\s*\(/, 'Blocking window.alert() calls are prohibited');
});

test('C-07: 100% PII, Local League & Commercial Vendor Sanitization', () => {
    const banned = /\b(Cedar Mill|CMCC|CMLL|DBat|D-BAT|Eric Gushurst|John Joerger|joerger\.org|503-388-3204)\b/i;
    for (const rel of PUBLIC_FILES) {
        const text = read(rel);
        const m = text.match(banned);
        assert.equal(m, null, `Sanitization violation "${m?.[0]}" found in ${rel}`);
    }
});

test('C-08: 100% Offline Ballpark Readiness & Protected External Assets', () => {
    assert.ok(exists('vendor/marked-12.0.1.min.js'), 'vendor/marked-12.0.1.min.js must exist locally');
    const markedSize = fs.statSync(path.join(ROOT, 'vendor/marked-12.0.1.min.js')).size;
    assert.ok(markedSize > 30000, `vendor/marked-12.0.1.min.js seems truncated (${markedSize} bytes)`);

    for (const rel of ['index.html', ...CHEAT_SHEETS]) {
        const html = read(rel);
        assert.doesNotMatch(html, /cdn\.tailwindcss\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com/i, `${rel} must have zero external CDN runtime dependencies`);
    }

    assert.ok(exists('logos/beaver.png'), 'Protected external workflow asset logos/beaver.png must remain untouched');
});

test('C-09: Cheat Sheets Print Safe-Zone Geometry, Left-Aligned Cells & Ink Checkboxes', () => {
    for (const rel of CHEAT_SHEETS) {
        const html = read(rel);
        assert.match(html, /@page\s*\{\s*size:\s*letter\s+landscape;\s*margin:\s*0\.25in;/, `${rel} must use 0.25in @page safe margin`);
        assert.match(html, /width:\s*10\.5in;\s*height:\s*7\.98in;/, `${rel} must use 10.5in x 7.98in safe-zone grid`);
        assert.match(html, /print-color-adjust:\s*exact/, `${rel} must enforce print-color-adjust: exact`);
        assert.match(html, /\.signal-table\s+td\s*\{[^}]*text-align:\s*left/, `${rel} table cells must be explicitly left-aligned`);
        if (html.includes('type="checkbox"')) {
            assert.match(html, /appearance:\s*none/, `${rel} checkboxes must use custom print-safe appearance:none borders`);
        }
    }
});

test('C-10: Umpire SVG Geometry (Pos A Behind 1B, Working Area vs Library) & 60ft/90ft Mechanics', () => {
    const ump = read('guides/html/umpire-cheat-sheet.html');
    const posAMatch = ump.match(/<circle[^>]*cx="92"[^>]*cy="(\d+(?:\.\d+)?)"[^>]*>\s*<text[^>]*>A<\/text>/);
    assert.ok(posAMatch, 'Expected Pos A circle + label in umpire-cheat-sheet.html SVG');
    assert.ok(Number(posAMatch[1]) < 50, `Pos A cy=${posAMatch[1]} must be < 50 (behind 1B, not in 1B coach box!)`);
    assert.match(ump, />WORKING<\/text>/, 'SVG must label inside oval WORKING');
    assert.match(ump, />LIB<\/text>/, 'SVG must label foul-line zones LIB');

    const { data } = loadCoachingData();
    assert.match(data['UMP-05'].content, /Outside Theory/i);
    assert.match(data['UMP-05'].content, /90ft Inside Mechanics/i);
});

test('C-11: Official 2025/2026 Little League Rulebook Regression Guards', () => {
    const ump = read('guides/html/umpire-cheat-sheet.html');
    const sk = read('guides/html/scorekeeper-cheat-sheet.html');
    const dataStr = read('coaching_data.js');

    for (const [name, content] of [['umpire-cheat-sheet', ump], ['scorekeeper-cheat-sheet', sk], ['coaching_data.js', dataStr]]) {
        assert.doesNotMatch(content, /2 consecutive innings in the field and bat once/i, `${name} contains legacy bat-once rule`);
        assert.doesNotMatch(content, /Illegal bat\s*=\s*Ejection/i, `${name} contains wrong 1st-offense illegal bat ejection`);
        assert.doesNotMatch(content, /hands behind catcher/i, `${name} contains finger-breaking plate hand placement`);
        assert.doesNotMatch(content, /award a base from there/i, `${name} contains wrong 1-base dugout throw award`);
        assert.doesNotMatch(content, /peels off to back up the catcher/i, `${name} contains wrong OF gap catcher noun`);
        assert.doesNotMatch(content, /crossove\b|LAZY RETURSS|is ensures/i, `${name} contains legacy typos`);
    }

    assert.doesNotMatch(ump, /<td>"Full Count!"<\/td>/i, 'Must verbalize "Three balls, two strikes!", never "Full Count!"');
    assert.match(ump, /C\s*&rarr;\s*P\s*&rarr;\s*C/i, 'Umpire sheet must include 3rd C->P->C 21-pitch crossover');
    assert.match(sk, /C\s*&rarr;\s*P\s*&rarr;\s*C/i, 'Scorekeeper sheet must include 3rd C->P->C 21-pitch crossover');
    assert.match(sk, /13\s*[–-]\s*16\s*Yrs/i, 'Scorekeeper sheet must include Ages 13-16 95-pitch row');
    assert.match(ump, /9\.03d|9\.03\(d\)/i, 'Umpire sheet must include Mandatory Adult Game Coordinator (Rule 9.03d)');
    assert.match(ump, /dangling throat guard/i, 'Umpire sheet must check Rule 1.17 dangling throat guard');
});

test('C-12: Git Feature Branch & Non-Destructive Hygiene Guard', () => {
    const branch = execFileSync('git', ['-C', ROOT, 'rev-parse', '--abbrev-ref', 'HEAD'], { encoding: 'utf8' }).trim();
    assert.notEqual(branch, 'main', 'Direct work on main branch is prohibited per CONTRIBUTING.md');
    assert.match(branch, /^(fb|fix)\//, `Branch "${branch}" must follow fb/* or fix/* naming convention`);

    const status = execFileSync('git', ['-C', ROOT, 'status', '--porcelain'], { encoding: 'utf8' });
    assert.doesNotMatch(status, /\b(old\/|rallyreport_v2\.db|static\/|MISSION_LOG\.md)\b/, 'Untracked PII/DB/log artifacts must be cleanly gitignored');
    assert.doesNotMatch(status, /logos\/beaver\.png/, 'logos/beaver.png must remain untouched');
});

test('C-13: Cache-Busting Version Parity & Stale-Cache Auto-Recovery Guard', async () => {
    const html = read('index.html');
    const { version } = loadCoachingData();
    assert.equal(version, '15.1', 'coaching_data.js must stamp globalThis.BACKSTOP_DATA_VERSION = "15.1"');

    const dataScriptMatch = html.match(/<script\s+src="coaching_data\.js\?v=([^"]+)"><\/script>/);
    assert.ok(dataScriptMatch, 'index.html must load coaching_data.js with a ?v= cache-busting parameter');
    assert.equal(dataScriptMatch[1], version, 'index.html ?v= parameter must match BACKSTOP_DATA_VERSION');

    assert.match(html, /<script\s+src="vendor\/marked-12\.0\.1\.min\.js\?v=12\.0\.1"><\/script>/, 'marked script must include ?v=12.0.1');
    for (const rel of CHEAT_SHEETS) {
        const escapedRel = rel.replace(/\//g, '\\/');
        assert.match(html, new RegExp(`href="${escapedRel}\\?v=[0-9.]+"`), `Dashboard link to ${rel} must include ?v= cache-buster`);
    }

    // Simulate stale v14.0 cached coachingData object (missing B1-S0 and outdated version)
    const staleData = { 'B1-S1': { book: 'Book I', section: '1. Old', title: 'Old', content: '...' } };
    const staleSandbox = loadAppSandbox(staleData, undefined);
    // Allow microtask queue for async fetch recovery
    await new Promise((r) => setImmediate(r));
    assert.ok(staleSandbox.__fetchedUrls.some(u => u.startsWith('coaching_data.js?bust=')), 'Stale coachingData must trigger cache-busted fetch recovery');
    assert.ok(staleSandbox.coachingData['B1-S0'], 'Stale coachingData object must be healed in-place with B1-S0');
});
