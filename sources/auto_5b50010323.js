(function () {
  'use strict';

  const SITE = {"key":"auto_5b50010323","kind":"image","homepage":"https://12305.612ctoc.cc:2096/","manifest":{"key":"auto_5b50010323","name":"php-图","version":"0.2.5","minAppVersion":"0.15.0","type":"comic","category":"gallery","homepage":"https://12305.612ctoc.cc:2096/","domains":["612ctoc.cc"],"defaultFeed":"f0","feeds":[{"key":"f0","label":"唯美写真","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]},{"key":"f1","label":"网友自拍","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]},{"key":"f2","label":"露出激情","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]},{"key":"f3","label":"美乳美臀","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]},{"key":"f4","label":"丝袜美腿","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]},{"key":"f5","label":"卡通漫画","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]},{"key":"f6","label":"欧美风情","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]},{"key":"f7","label":"ＡＩ图展","options":[{"key":"category","label":"分类","type":"select","default":"","dynamic":true,"values":[]}]}],"description":"自动抓取生成的站点（612ctoc.cc）","imageHeaders":{"Referer":"https://12305.612ctoc.cc:2096/"}},"feeds":[{"key":"f0","label":"唯美写真","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=14","pageBased":false},{"key":"f1","label":"网友自拍","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=15","pageBased":false},{"key":"f2","label":"露出激情","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=16","pageBased":false},{"key":"f3","label":"美乳美臀","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=49","pageBased":false},{"key":"f4","label":"丝袜美腿","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=21","pageBased":false},{"key":"f5","label":"卡通漫画","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=106","pageBased":false},{"key":"f6","label":"欧美风情","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=114","pageBased":false},{"key":"f7","label":"ＡＩ图展","url":"https://12305.612ctoc.cc:2096/pw/thread.php?fid=210","pageBased":false}],"headers":{},"idSalt":"2"};
  const FEEDS = SITE.feeds || [{ key: 'f0', label: '最新', url: SITE.homepage, pageBased: false }];
  const HEADERS = SITE.headers || {};
  const ID_SALT = SITE.idSalt ? String(SITE.idSalt) : '';

  function withIdSalt(raw) {
    if (!ID_SALT) return String(raw || '');
    try {
      const u = new URL(String(raw));
      u.searchParams.set('hpv', ID_SALT);
      return u.href;
    } catch (e) { return String(raw || ''); }
  }

  function withoutIdSalt(raw) {
    if (!ID_SALT) return String(raw || '');
    try {
      const u = new URL(String(raw));
      if (u.searchParams.get('hpv') === ID_SALT) u.searchParams.delete('hpv');
      return u.href;
    } catch (e) { return String(raw || ''); }
  }

  function isEl(v) { return !!(v && v.nodeType === 1); }
  function isNode(v) { return !!(v && v.nodeType); }
  function isArray(v) { return Object.prototype.toString.call(v) === '[object Array]'; }
  function cls(el) { return String((el && (el.getAttribute('class') || '')) + ' ' + (el && (el.getAttribute('id') || ''))).trim(); }
  function textOf(el) { return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function unescapeSlashes(s) { return String(s || '').replace(/\\\//g, '/'); }
  function hostOf(raw) {
    try {
      const u = new URL(raw);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
      return u.hostname.toLowerCase();
    } catch (e) { return ''; }
  }
  function siteRoot() {
    let h = hostOf(SITE.homepage || '');
    const parts = h.split('.');
    if (parts.length <= 2) return h;
    const multi = /^(?:com|net|org|gov|edu|co)\.(?:cn|uk|jp|tw|hk|kr|au|br|in|sg|my|id|th|vn|ph|ar|co|pe|tr|ua|ru|za|il|sa|ae|eg|pk|ng|ke|nz)$/i;
    if (multi.test(parts.slice(-2).join('.'))) return parts.slice(-3).join('.');
    return parts.slice(-2).join('.');
  }
  function absUrl(raw, base, opts) {
    let s = unescapeSlashes(String(raw == null ? '' : raw).trim());
    if (!s || s === '#' || /^javascript:/i.test(s) || /^data:/i.test(s)) return '';
    if (s.indexOf('//') === 0) s = 'https:' + s;
    try {
      const u = new URL(s, base || SITE.homepage || undefined);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
      if (u.username || u.password) return '';
      if (opts && opts.resource) {
        u.protocol = 'https:';
        u.port = '';
      }
      return u.href;
    } catch (e) { return ''; }
  }
  function resourceUrl(raw, base) {
    const url = absUrl(raw, base, { resource: true });
    if (!url) return '';
    const h = hostOf(url);
    if (!h || h === 'localhost' || /\.local$/i.test(h) || /^\d+(\.\d+){3}$/.test(h)) return '';
    return url;
  }
  function sameSite(url) {
    const h = hostOf(url);
    if (!h) return false;
    const home = hostOf(SITE.homepage || '');
    const root = siteRoot();
    if (h === home || (home && h.endsWith('.' + home)) || h === root || h.endsWith('.' + root)) return true;
    const declared = (SITE.manifest && Array.isArray(SITE.manifest.domains)) ? SITE.manifest.domains : [];
    for (let i = 0; i < declared.length; i++) {
      const d = String(declared[i] || '').toLowerCase().replace(/^\.+/, '');
      if (d && (h === d || h.endsWith('.' + d))) return true;
    }
    return false;
  }
  function isPlaceholder(url) {
    return !url || /(?:^|\/)(?:blank|spacer|pixel|loading|lazy|placeholder|default|nopic|no-image)(?:[^a-z]|$)/i.test(url) ||
      /(?:^|\/)(?:headtopic|digest|multipage|post|reply|rss|cancel|collect)(?:[-_][^/]*)?\.(?:gif|png)$/i.test(url) ||
      /\/(?:face|level)\/[^/]+\.(?:gif|png)$/i.test(url) ||
      /\/images?\/wind\//i.test(url) ||
      /data:image/i.test(url);
  }
  function isBadClass(el) {
    return /(?:^|[-_ ])(?:ad|ads|advert|banner|share|social|related|recommend|rank|ranking|sidebar|comment|footer|header|menu|nav|navbar|logo|avatar|emoji)(?:$|[-_ ])/i.test(cls(el));
  }
  function insideBad(el, stop) {
    let cur = el;
    while (cur && cur !== stop) {
      if (cur.nodeType === 1) {
        const tag = String(cur.tagName || '').toUpperCase();
        // Layout themes often put classes like "header" or "menu" on <body>.
        // Those describe the page chrome as a whole, not this subtree.
        if (tag !== 'BODY' && tag !== 'HTML' &&
            (isBadClass(cur) || /^(?:NAV|HEADER|FOOTER|ASIDE)$/i.test(tag))) return true;
      }
      cur = cur.parentNode;
    }
    return false;
  }

  function headersWith(extra) {
    const out = {};
    for (const k of Object.keys(HEADERS)) out[k] = HEADERS[k];
    if (extra) for (const k of Object.keys(extra)) out[k] = extra[k];
    return out;
  }
  async function fetchText(api, url, opts) {
    opts = opts || {};
    let res;
    try {
      const request = {
        url: url,
        method: opts.method || 'GET',
        headers: headersWith(opts.headers),
        body: opts.body
      };
      if (opts.readOnly === true) request.readOnly = true;
      res = await api.http.request(request);
    } catch (e) {
      if (e && e.code) throw e;
      throw Park.error('NETWORK', '站点请求失败');
    }
    if (!res || !res.ok) {
      const status = res ? res.status : 0;
      throw Park.error('HTTP', '站点返回 HTTP {status}', { status: status, params: { status: status } });
    }
    return { body: res.body || '', url: res.url || url };
  }
  function parseDoc(body) {
    try { return Park.html.parse(body); } catch (e) { return null; }
  }

  function isArticleish(url) {
    try {
      const u = new URL(url);
      const p = u.pathname;
      if (p === '/' || p === '') return false;
      if (/\/(?:tag|tags|category|categories|author|search|login|register|about|contact|privacy|terms|page)(?:\/|$)/i.test(p)) return false;
      const query = u.search || '';
      const hasItemId = /[?&](?:tid|threadid|topicid|id)=[^&]+/i.test(query);
      if (/[?&]fid=[^&]+/i.test(query) && !hasItemId) return false;
      if (/[?&]action=(?:topic|post|favor|feed|show|login|register)(?:&|$)/i.test(query) && !hasItemId) return false;
      if (/\/(?:thread|forum|u|user|index|search|login|register)\.php$/i.test(p) && !hasItemId) return false;
      if (/[?&](?:page|fpage|pageno|p)=[^&]+/i.test(query)) return false;
      return true;
    } catch (e) { return false; }
  }

  function anchorsIn(node) {
    const out = [];
    if (!node) return out;
    if (node.tagName === 'A') out.push(node);
    if (node.querySelectorAll) {
      const as = node.querySelectorAll('a[href]');
      for (let i = 0; i < as.length; i++) if (out.indexOf(as[i]) < 0) out.push(as[i]);
    }
    return out;
  }

  function pickLink(node, base) {
    let best = '', bestScore = -1;
    const as = anchorsIn(node);
    for (let i = 0; i < as.length; i++) {
      const a = as[i];
      const url = absUrl(a.getAttribute('href'), base, {});
      if (!url || !sameSite(url) || !isArticleish(url)) continue;
      let score = 0;
      if (a.querySelector && a.querySelector('img')) score += 3;
      if (a.getAttribute('title')) score += 1;
      const t = textOf(a);
      if (t.length >= 4) score += 1;
      if (/\/(?:article|post|detail|video|gallery|photo|p|v)\b|\/\d+/i.test(new URL(url).pathname)) score += 2;
      if (score > bestScore) { bestScore = score; best = url; }
    }
    return best;
  }

  function pickTitle(node, linkEl) {
    if (!node) return '';
    const candidates = [];
    if (node.querySelectorAll) {
      const sels = '[class*="title"],[class*="name"],[class*="headline"],[class*="subject"],[class*="caption"]';
      let list = [];
      try { list = node.querySelectorAll(sels); } catch (e) {}
      for (let i = 0; i < list.length; i++) candidates.push(list[i]);
      const hs = node.querySelectorAll('h1,h2,h3,h4');
      for (let i = 0; i < hs.length; i++) candidates.push(hs[i]);
    }
    let best = '';
    let bestRank = -1;
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (insideBad(el, node)) continue;
      const t = textOf(el);
      if (!t || t.length < 2 || t.length > 240) continue;
      let rank = 0;
      const c = cls(el);
      if (/title|headline|subject|name/i.test(c)) rank += 2;
      if (/^H[1-4]$/i.test(el.tagName || '')) rank += 1;
      if (t.length > 120) rank -= 1;
      if (rank > bestRank) { bestRank = rank; best = t; }
    }
    if (best) return best;
    if (linkEl) {
      const t = linkEl.getAttribute('title');
      if (t && t.trim()) return t.trim();
      const img = linkEl.querySelector && linkEl.querySelector('img');
      if (img) {
        const alt = img.getAttribute('alt');
        if (alt && alt.trim().length >= 2) return alt.trim();
      }
      const txt = textOf(linkEl);
      if (txt) return txt.slice(0, 240);
    }
    return '';
  }

  function imageFromEl(el) {
    if (!isEl(el)) return '';
    if (isBadClass(el) || insideBad(el, null)) return '';
    const w = parseInt(el.getAttribute('width') || '0', 10);
    const h = parseInt(el.getAttribute('height') || '0', 10);
    if (w && h && w < 80 && h < 80) return '';
    if (el.tagName === 'IMG') {
      const attrs = ['data-original', 'data-src', 'data-lazy-src', 'data-url', 'src', 'data-image', 'data-thumb'];
      for (let i = 0; i < attrs.length; i++) {
        const raw = el.getAttribute(attrs[i]);
        if (!raw) continue;
        const url = resourceUrl(raw, SITE.homepage);
        if (url && !isPlaceholder(url)) return url;
      }
      const srcset = el.getAttribute('data-srcset') || el.getAttribute('srcset');
      if (srcset) {
        const first = srcset.split(',')[0].trim().split(/\s+/)[0];
        const url = resourceUrl(first, SITE.homepage);
        if (url && !isPlaceholder(url)) return url;
      }
      return '';
    }
    const style = el.getAttribute('style') || '';
    if (style.indexOf('url(') >= 0) {
      const re = /url\((['"]?)(.*?)\1\)/gi;
      let m;
      while ((m = re.exec(style)) !== null) {
        const url = resourceUrl(m[2], SITE.homepage);
        if (url && !isPlaceholder(url)) return url;
      }
    }
    return '';
  }

  function pickImage(node, base) {
    if (!node) return '';
    let list = [];
    if (node.tagName === 'IMG') list.push(node);
    if (node.querySelectorAll) list = list.concat(Array.from(node.querySelectorAll('img')));
    let best = '';
    for (let i = 0; i < list.length; i++) {
      if (insideBad(list[i], node)) continue;
      if (list[i].tagName === 'IMG') {
        const w = parseInt(list[i].getAttribute('width') || '0', 10);
        const h = parseInt(list[i].getAttribute('height') || '0', 10);
        if ((w && w < 40) || (h && h < 40)) continue;
        const attrs = ['data-original', 'data-src', 'data-lazy-src', 'src', 'data-url', 'data-image'];
        for (let j = 0; j < attrs.length; j++) {
          const raw = list[i].getAttribute(attrs[j]);
          if (!raw) continue;
          const url = resourceUrl(raw, base || SITE.homepage);
          if (url && !isPlaceholder(url)) { best = url; break; }
        }
        if (best) break;
      }
    }
    if (best) return best;
    // Background-image thumbnails (common on card grids).
    if (node.querySelectorAll) {
      const all = node.querySelectorAll('[style*="url("]');
      for (let i = 0; i < all.length; i++) {
        if (insideBad(all[i], node)) continue;
        const style = all[i].getAttribute('style') || '';
        const re = /url\((['"]?)(.*?)\1\)/gi;
        let m;
        while ((m = re.exec(style)) !== null) {
          const url = resourceUrl(m[2], base || SITE.homepage);
          if (url && !isPlaceholder(url)) return url;
        }
      }
    }
    return '';
  }

  function detectGroup(doc, base) {
    const parents = doc.querySelectorAll('ul,ol,div,section,main,tbody');
    const groups = [];
    for (let pi = 0; pi < parents.length; pi++) {
      const parent = parents[pi];
      if (isBadClass(parent)) continue;
      if (insideBad(parent, null)) continue;
      let children;
      try { children = Array.from(parent.children || []); } catch (e) { continue; }
      if (children.length < 3) continue;
      const items = [];
      let imgCount = 0, titleCount = 0;
      const seen = {};
      for (let ci = 0; ci < children.length; ci++) {
        const child = children[ci];
        if (insideBad(child, parent)) continue;
        const link = pickLink(child, base);
        if (!link || seen[link]) continue;
        const img = pickImage(child, base);
        const title = pickTitle(child, anchorsIn(child)[0] || child);
        if (!img && !title) continue;
        if (img) imgCount++;
        if (title) titleCount++;
        seen[link] = 1;
        items.push({ id: link, title: title || link, cover: img || '' });
      }
      if (items.length < 3) continue;
      let score = items.length * 3 + imgCount * 2 + titleCount;
      const c = cls(parent);
      if (/new-article-list|article-list|post-list|video-list|gallery|grid|cards|list|items/i.test(c)) score += 2;
      if (/sidebar|related|recommend|rank|hot/i.test(c)) score -= 8;
      if (parent.tagName === 'UL' || parent.tagName === 'OL') score += 1;
      groups.push({ score: score, items: items });
    }
    groups.sort(function (a, b) { return b.score - a.score; });
    return groups.length ? groups[0].items : [];
  }

  function detectFallbackItems(doc, base) {
    const anchors = doc.querySelectorAll('a[href]');
    const items = [];
    const seen = {};
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      if (insideBad(a, null)) continue;
      const link = absUrl(a.getAttribute('href'), base, {});
      if (!link || !sameSite(link) || !isArticleish(link) || seen[link]) continue;
      const img = pickImage(a, base);
      if (!img) continue;
      const title = pickTitle(a, a);
      if (!title) continue;
      seen[link] = 1;
      items.push({ id: link, title: title, cover: img });
      if (items.length >= 60) break;
    }
    return items;
  }

  function findNext(doc, base) {
    let el = null;
    try { el = doc.querySelector('link[rel="next"],a[rel="next"]'); } catch (e) {}
    if (el && el.getAttribute('href')) {
      const u = absUrl(el.getAttribute('href'), base, {});
      if (u && sameSite(u)) return u;
    }
    const as = doc.querySelectorAll('a[href]');
    // Numeric pagination (e.g. PHPWind "1 2 3 ... »"). Use the exact next page
    // instead of a trailing "»" link that may jump to the last page.
    try {
      const current = new URL(base);
      const currentPage = parseInt(current.searchParams.get('page') || '1', 10) || 1;
      for (let i = 0; i < as.length; i++) {
        const u = absUrl(as[i].getAttribute('href'), base, {});
        if (!u || !sameSite(u)) continue;
        const next = new URL(u);
        const currentFid = current.searchParams.get('fid') || '';
        const nextFid = next.searchParams.get('fid') || '';
        if (currentFid && nextFid !== currentFid) continue;
        const currentTid = current.searchParams.get('tid') || '';
        const nextTid = next.searchParams.get('tid') || '';
        if (currentTid && nextTid !== currentTid) continue;
        const page = parseInt(next.searchParams.get('page') || '0', 10);
        if (page === currentPage + 1) return u;
      }
    } catch (e) {}
    const words = /下一页|下一頁|下页|下頁|next|›|»|＞|>$/i;
    for (let i = 0; i < as.length; i++) {
      const t = textOf(as[i]);
      if (!words.test(t)) continue;
      const u = absUrl(as[i].getAttribute('href'), base, {});
      if (u && sameSite(u)) return u;
    }
    return '';
  }

  function mainContainer(doc) {
    const sels = 'article,main,[id*="article"],[class*="article"],[id*="content"],[class*="content"],[id*="detail"],[class*="detail"],[id*="post"],[class*="post"],[id*="entry"],[class*="entry"],[id*="gallery"],[class*="gallery"]';
    let candidates = [];
    try { candidates = Array.from(doc.querySelectorAll(sels)); } catch (e) {}
    let best = null, bestScore = -1;
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (isBadClass(el) || insideBad(el, null)) continue;
      if (el === doc.body || el === doc.documentElement) continue;
      let imgs = 0, links = 0;
      try { imgs = el.querySelectorAll('img').length; links = el.querySelectorAll('a').length; } catch (e) {}
      const t = textOf(el);
      if (imgs < 1 && t.length < 200) continue;
      let score = imgs * 5 + Math.min(t.length, 8000) / 100 - links * 0.3;
      if (/article|content|detail|post|entry|gallery/i.test(cls(el))) score += 3;
      if (/^ARTICLE$/i.test(el.tagName || '') || /^MAIN$/i.test(el.tagName || '')) score += 2;
      if (score > bestScore) { bestScore = score; best = el; }
    }
    return best;
  }

  function extractImages(doc, container) {
    const out = [];
    const seen = {};
    function add(raw, base) {
      const url = resourceUrl(raw, base || SITE.homepage);
      if (!url || isPlaceholder(url)) return;
      if (/(?:^|[-_/])(?:logo|icon|avatar|emoji|sprite|spacer|loading|placeholder|banner|adverts?)(?:[-_.]|$)/i.test(url)) return;
      if (seen[url]) return;
      seen[url] = 1;
      out.push(url);
    }
    function collect(root, stopAt) {
      if (!root) return;
      let imgs = [];
      try { imgs = root.querySelectorAll('img'); } catch (e) {}
      for (let i = 0; i < imgs.length; i++) {
        if (insideBad(imgs[i], stopAt || root)) continue;
        const img = imgs[i];
        const attrs = ['data-original', 'data-src', 'data-lazy-src', 'data-url', 'src', 'data-image'];
        let chosen = '';
        for (let j = 0; j < attrs.length; j++) {
          const raw = img.getAttribute(attrs[j]);
          if (!raw) continue;
          const url = resourceUrl(raw, SITE.homepage);
          if (url && !isPlaceholder(url)) { chosen = url; break; }
        }
        // A thumbnail linking to the full image is usually better for readers.
        const a = img.parentNode && img.parentNode.tagName === 'A' ? img.parentNode : null;
        if (a) {
          const href = absUrl(a.getAttribute('href'), SITE.homepage, {});
          if (href && /\.(?:jpe?g|png|webp|gif|bmp|avif)(?:\?|#|$)/i.test(href)) chosen = resourceUrl(href, SITE.homepage) || chosen;
        }
        if (chosen) add(chosen, SITE.homepage);
      }
      let bg = [];
      try { bg = root.querySelectorAll('[style*="url("]'); } catch (e) {}
      for (let i = 0; i < bg.length; i++) {
        if (insideBad(bg[i], stopAt || root)) continue;
        const style = bg[i].getAttribute('style') || '';
        const re = /url\((['"]?)(.*?)\1\)/gi;
        let m;
        while ((m = re.exec(style)) !== null) add(m[2], SITE.homepage);
      }
    }
    if (container && container !== doc && container !== doc.body) collect(container, container);
    if (!out.length) {
      const body = doc.body || doc;
      collect(body, body);
    }
    return out;
  }

  function pageUrl(template, page) {
    return String(template || '').replace(/\{\{page\}\}/g, String(page));
  }

  function pageInUrl(url, page) {
    let s = String(url || '');
    s = s.replace(/([?&](?:page|p|pg|pageNo|page_index|pageIndex|pageNumber|page_num)=)1\b/i, '$1' + page);
    s = s.replace(/\/page\/1(?=[/?#.]|$)/i, '/page/' + page);
    s = s.replace(/\/index_1\.html/i, '/index_' + page + '.html');
    s = s.replace(/\/(?:index|list|category)-1(?=[/?#.]|$)/i, (m) => m.replace(/-1$/, '-' + page));
    return s;
  }

  function discoverCategories(doc, base) {
    const seen = {}, out = [];
    const utility = /^(?:首页|主页|登录|注册|搜索|查找|用户|会员|收藏|历史|帮助|关于|联系|隐私|条款|返回|更多|加载更多|下一页|上一页|login|register|sign in|sign up|home|search)$/i;
    let current = '';
    try { const u = new URL(base); current = u.origin + u.pathname + u.search; } catch (e) {}
    function labelOf(a) {
      return (textOf(a) || a.getAttribute('title') || a.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();
    }
    function add(a, forcedLabel) {
      const href = absUrl(a.getAttribute('href'), base, {});
      if (!href || !sameSite(href)) return;
      const label = String(forcedLabel || labelOf(a) || '').replace(/\s+/g, ' ').trim();
      if (!label || label.length > 40 || utility.test(label)) return;
      if (!/[A-Za-z0-9\u00C0-\uFFFF]/.test(label)) return;
      if (/^(?:\d+|下一页|上一页|next|prev|previous)$/i.test(label)) return;
      if (/(?:登录|注册|登入|註冊|登錄|login|register|sign\s*in|sign\s*up)/i.test(label)) return;
      if (/(?:首页|主页)/i.test(label)) return;
      if (/(?:客户端|邮箱|申请删除|删除内容|DMCA|版权|举报|关于我们|联系我们|隐私|条款)/i.test(label)) return;
      let parsed;
      try { parsed = new URL(href); } catch (e) { return; }
      if (parsed.pathname === '/' && !parsed.search) return;
      if (/\/(?:user|login|logout|register|signup|signin|search|about|contact|privacy|terms|help|page|feed|iosapp|dmca|cdn-cgi)(?:\/|\.|$)/i.test(parsed.pathname)) return;
      if (/\/u\.php$/i.test(parsed.pathname)) return;
      if (/[?&](?:page|p|pg|pageNo|page_index|pageIndex|pageNumber|page_num)=/i.test(parsed.search)) return;
      if (href === current) return;
      if (seen[href]) {
        if (forcedLabel && forcedLabel.length > 1) {
          for (let i = 0; i < out.length; i++) {
            if (out[i].value === href && (out[i].label === '@' || out[i].label.length < 2)) {
              out[i].label = label;
              break;
            }
          }
        }
        return;
      }
      seen[href] = 1;
      out.push({ value: href, label: label });
    }
    const sels = 'nav a[href],header a[href],[role="navigation"] a[href],[class*="nav"] a[href],[id*="nav"] a[href],[class*="menu"] a[href],[id*="menu"] a[href],[class*="category"] a[href],[id*="category"] a[href],[class*="sort"] a[href],[id*="sort"] a[href],[class*="tab"] a[href],[id*="tab"] a[href],[class*="filter"] a[href]';
    let anchors = [];
    try { anchors = Array.from(doc.querySelectorAll(sels)); } catch (e) {}
    for (let i = 0; i < anchors.length; i++) add(anchors[i]);
    // Tag archives (e.g. /t/%E7%B4%A0%E4%BA%BA or /?tag=...) are real
    // category pages even when the main navigation already has categories.
    let tagLinks = [];
    try { tagLinks = Array.from(doc.querySelectorAll('a[href]')); } catch (e) {}
    for (let i = 0; i < tagLinks.length; i++) {
      const href = absUrl(tagLinks[i].getAttribute('href'), base, {});
      if (!href || !sameSite(href)) continue;
      let isTag = false;
      try {
        const u = new URL(href);
        isTag = /\/(?:t|tag|tags)\/[^/]+/i.test(u.pathname) ||
          /[?&](?:tag|tag_id|tags)=[^&]+/i.test(u.search);
      } catch (e) {}
      if (isTag) add(tagLinks[i]);
    }
    // Forum tables often put the real subforum name in a heading and use a
    // decorative "@" link before it. Add those subforums with the heading as
    // their label so they are selectable in the filter panel.
    let forumRows = [];
    try { forumRows = Array.from(doc.querySelectorAll('tr')); } catch (e) {}
    for (let ri = 0; ri < forumRows.length; ri++) {
      const row = forumRows[ri];
      const heading = row.querySelector('h2,h3,h4');
      const title = heading ? String(textOf(heading) || '').replace(/\s+/g, ' ').trim() : '';
      if (!title) continue;
      let rowLinks = [];
      try { rowLinks = Array.from(row.querySelectorAll('a[href]')); } catch (e) {}
      for (let ai = 0; ai < rowLinks.length; ai++) {
        const href = absUrl(rowLinks[ai].getAttribute('href'), base, {});
        if (!href) continue;
        let u;
        try { u = new URL(href); } catch (e) { continue; }
        if (/\/thread\.php$/i.test(u.pathname) && /[?&]fid=\d+/i.test(u.search)) {
          add(rowLinks[ai], title);
          break;
        }
      }
    }
    if (out.length < 2) {
      // Site menus are not always semantic. Look for a group of short links
      // repeated under the same container (candidate navigation bar).
      const parents = doc.querySelectorAll('ul,ol,div,section');
      for (let pi = 0; pi < parents.length; pi++) {
        let children = [];
        try { children = Array.from(parents[pi].children || []); } catch (e) { continue; }
        if (children.length < 3) continue;
        let short = 0;
        const hits = [];
        for (let ci = 0; ci < children.length; ci++) {
          const a = children[ci].tagName === 'A' ? children[ci] : (children[ci].querySelector ? children[ci].querySelector('a[href]') : null);
          if (!a) continue;
          const label = labelOf(a);
          if (!label || label.length > 20) continue;
          short++;
          hits.push(a);
        }
        if (short >= 3) for (let i = 0; i < hits.length; i++) add(hits[i]);
        if (out.length >= 2) break;
      }
    }
    if (out.length < 2) {
      // Last resort: links that point at obvious category/listing paths.
      let all = [];
      try { all = Array.from(doc.querySelectorAll('a[href]')); } catch (e) {}
      for (let i = 0; i < all.length; i++) {
        const href = absUrl(all[i].getAttribute('href'), base, {});
        if (!href || !sameSite(href)) continue;
        let ok = false;
        try {
          const u = new URL(href);
          ok = /\/(?:category|categories|cat|type|tag|tags|genre|sort|list|area|region|series|c|t|hot|top|popular)(?:\/|$)/i.test(u.pathname) ||
            /[?&](?:cat|category|cate|type|t|tag|class|sort|area|region|genre)=/i.test(u.search);
        } catch (e) {}
        if (ok) add(all[i]);
      }
    }
    return out.slice(0, 200);
  }

  async function feedImpl(api, key, args) {
    args = args || {};
    let feed = FEEDS[0];
    for (let i = 0; i < FEEDS.length; i++) if (FEEDS[i].key === key) { feed = FEEDS[i]; break; }
    const page = Math.max(1, parseInt(args.page, 10) || 1);
    const selected = args.options && typeof args.options.category === 'string' ? args.options.category : '';
    let url = typeof args.cursor === 'string' && /^https?:\/\//i.test(args.cursor) ? args.cursor : pageUrl(feed.url, page);
    if (!args.cursor && selected) {
      const cat = absUrl(selected, SITE.homepage, {});
      if (!cat || !sameSite(cat)) throw Park.error('CONFIG', '分类地址无效');
      // Validate against the directory exposed by the site navigation.
      const baseRes = await fetchText(api, pageUrl(feed.url, 1), {});
      const baseDoc = parseDoc(baseRes.body);
      const cats = baseDoc ? discoverCategories(baseDoc, baseRes.url) : [];
      let found = false;
      for (let i = 0; i < cats.length; i++) if (cats[i].value === cat) { found = true; break; }
      if (!found) throw Park.error('CONFIG', '分类页无效');
      url = feed.pageBased ? pageInUrl(cat, page) : cat;
    }
    const res = await fetchText(api, url, {});
    const doc = parseDoc(res.body);
    if (!doc) throw Park.error('PARSE', '页面解析失败');
    let items = detectGroup(doc, res.url);
    if (!items.length) items = detectFallbackItems(doc, res.url);
    if (!items.length) {
      // A pasted article URL can still work as a single-entry list.
      const container = mainContainer(doc);
      const imgs = container ? extractImages(doc, container) : [];
      if (imgs.length >= 2) {
        const title = doc.querySelector('meta[property="og:title"]') ?
          (doc.querySelector('meta[property="og:title"]').getAttribute('content') || '') : '';
        items = [{ id: res.url, title: title || textOf(doc.querySelector('h1')) || res.url, cover: imgs[0] }];
      }
    }
    if (!items.length) throw Park.error('UNSUPPORTED', '未找到列表');
    if (ID_SALT) {
      for (let i = 0; i < items.length; i++) items[i].id = withIdSalt(items[i].id);
    }
    const next = findNext(doc, res.url);
    const out = { items: items.slice(0, 80), page: page, hasNext: false };
    if (next) { out.hasNext = true; out.cursor = next; }
    else if (feed.pageBased) out.hasNext = items.length > 0;
    return out;
  }

  function meta(doc, selector) {
    try {
      const el = doc.querySelector(selector);
      return el ? String(el.getAttribute('content') || '') : '';
    } catch (e) { return ''; }
  }

  function cleanTitle(t) {
    let s = String(t || '').replace(/\s+/g, ' ').trim();
    if (!s) return '';
    const parts = s.split(/\s+[-|–—]\s+/);
    return parts.length > 1 ? parts[0].trim() : s;
  }

  function cleanDescription(value) {
    let s = String(value || '');
    s = s.replace(/\[img\][\s\S]*?\[\/img\]/gi, ' ');
    s = s.replace(/\[img\][^\s\]]*(?:\s+\.\.)?/gi, ' ');
    s = s.replace(/\[url=[^\]]*\]([\s\S]*?)\[\/url\]/gi, '$1');
    s = s.replace(/\[\/?(?:b|i|u|s|color|size|font|align|quote|code|list|\*|hr|br|table|tr|td|img)[^\]]*\]/gi, ' ');
    s = s.replace(/\s+/g, ' ').trim();
    return s.slice(0, 2000);
  }

  function threadPages(doc, base, target) {
    let current;
    try { current = new URL(target); } catch (e) { return null; }
    const tid = current.searchParams.get('tid') || '';
    if (!tid) return null;
    const pages = {};
    const currentPage = parseInt(current.searchParams.get('page') || '1', 10) || 1;
    pages[currentPage] = target;
    let anchors = [];
    try { anchors = Array.from(doc.querySelectorAll('a[href]')); } catch (e) {}
    for (let i = 0; i < anchors.length; i++) {
      const href = absUrl(anchors[i].getAttribute('href'), base, {});
      if (!href) continue;
      let u;
      try { u = new URL(href); } catch (e) { continue; }
      if ((u.searchParams.get('tid') || '') !== tid) continue;
      const page = parseInt(u.searchParams.get('page') || '0', 10);
      if (!page || page < 1 || page > 500) continue;
      if (!pages[page]) pages[page] = href;
    }
    const numbers = Object.keys(pages).map(Number).sort(function (a, b) { return a - b; });
    if (numbers.length < 2) return null;
    return numbers.map(function (page) { return { page: page, url: pages[page] }; });
  }

  async function detailImpl(api, id, preview) {
    const target = absUrl(withoutIdSalt(id), SITE.homepage, {});
    if (!target) throw Park.error('CONFIG', '作品地址无效');
    const res = await fetchText(api, target, {});
    const doc = parseDoc(res.body);
    if (!doc) throw Park.error('PARSE', '页面解析失败');
    let title = preview && preview.title ? cleanTitle(preview.title) : '';
    if (!title) title = cleanTitle(meta(doc, 'meta[property="og:title"]') || meta(doc, 'meta[name="twitter:title"]'));
    if (!title) title = cleanTitle(textOf(doc.querySelector('h1')));
    if (!title) title = cleanTitle(textOf(doc.querySelector('title')));
    let cover = preview && preview.cover ? resourceUrl(preview.cover, target) : '';
    if (!cover) cover = resourceUrl(meta(doc, 'meta[property="og:image"]') || meta(doc, 'meta[name="twitter:image"]'), target);
    if (!cover) {
      const container = mainContainer(doc);
      const imgs = extractImages(doc, container);
      if (imgs.length) cover = imgs[0];
    }
    const description = cleanDescription(meta(doc, 'meta[name="description"]') || meta(doc, 'meta[property="og:description"]') || '');
    const out = {
      id: ID_SALT ? withIdSalt(target) : target,
      title: title || target,
      cover: cover || '',
      url: target,
      authors: [],
      description: description,
      chapters: null
    };
    if (SITE.kind === 'video') {
      out.mediaKind = 'video';
    } else {
      out.mediaKind = 'comic';
      const pages = threadPages(doc, res.url, target);
      if (pages) {
        out.chapters = pages.map(function (p) {
          return { id: String(p.page), title: '第' + p.page + '页' };
        });
      } else {
        out.chapters = null;
        out.singleChapterId = 'main';
      }
    }
    return out;
  }

  async function chapterImpl(api, id, chapterId) {
    let target = absUrl(withoutIdSalt(id), SITE.homepage, {});
    if (!target) throw Park.error('CONFIG', '作品地址无效');
    if (/^\d+$/.test(String(chapterId || ''))) {
      try {
        const u = new URL(target);
        u.searchParams.set('page', String(parseInt(chapterId, 10)));
        target = u.href;
      } catch (e) {}
    }
    const res = await fetchText(api, target, {});
    const doc = parseDoc(res.body);
    if (!doc) throw Park.error('PARSE', '页面解析失败');
    const container = mainContainer(doc);
    let imgs = extractImages(doc, container);
    if (!imgs.length) throw Park.error('PARSE', '未找到图片');
    return { pages: imgs.map(function (url) { return { url: url }; }) };
  }

  function cleanWebUrl(id) {
    let page = absUrl(String(id || ''), SITE.homepage, {});
    if (!page) return '';
    try {
      const u = new URL(page);
      u.protocol = 'https:';
      u.port = '';
      u.username = '';
      u.password = '';
      return u.href;
    } catch (e) { return ''; }
  }

  function iframeHosts(doc) {
    const out = [];
    const seen = {};
    let frames = [];
    try { frames = doc.querySelectorAll('iframe[src],embed[src]'); } catch (e) {}
    for (let i = 0; i < frames.length; i++) {
      const url = absUrl(frames[i].getAttribute('src'), SITE.homepage, {});
      const h = hostOf(url);
      if (h && !seen[h]) { seen[h] = 1; out.push(h); }
    }
    return out;
  }

  async function webVideoImpl(api, id) {
    const page = cleanWebUrl(withoutIdSalt(id));
    if (!page) throw Park.error('CONFIG', '播放地址无效');
    let frames = [];
    try {
      const res = await fetchText(api, page, {});
      const doc = parseDoc(res.body);
      if (doc) frames = iframeHosts(doc);
    } catch (e) {}
    return { url: page, frameDomains: frames };
  }

  function tagAttrs(tag) {
    const out = {};
    const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
    let m;
    while ((m = re.exec(String(tag || '')))) {
      out[m[1].toLowerCase()] = m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : m[4]);
    }
    return out;
  }

  function formFields(form) {
    const fields = [];
    let nodes = [];
    try { nodes = Array.from(form.querySelectorAll('input,select,textarea')); } catch (e) {}
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      const name = el.getAttribute('name');
      if (!name || el.hasAttribute('disabled')) continue;
      let type = String(el.getAttribute('type') || '').toLowerCase();
      if (!type) type = el.tagName === 'INPUT' ? 'text' : String(el.tagName || '').toLowerCase();
      if (type === 'submit' || type === 'button' || type === 'image' || type === 'reset' || type === 'file') continue;
      if ((type === 'checkbox' || type === 'radio') && !el.hasAttribute('checked')) continue;
      let value = el.getAttribute('value') || '';
      if (el.tagName === 'TEXTAREA') value = textOf(el) || value;
      else if (el.tagName === 'SELECT') {
        const opt = el.querySelector('option[selected]') || el.querySelector('option');
        value = opt ? (opt.getAttribute('value') || textOf(opt)) : value;
      }
      fields.push({
        name: name,
        value: value,
        type: type,
        hint: (el.getAttribute('placeholder') || '') + ' ' + (el.getAttribute('aria-label') || '')
      });
    }
    return fields;
  }

  function searchFieldScore(field) {
    if (field.type !== 'text' && field.type !== 'search' && field.type !== 'textarea' && field.type !== '') return -100;
    let score = 0;
    if (field.type === 'search') score += 4;
    if (/^(?:q|s|k|kw|keyword|search|query|wd|word|tag|key)$/i.test(field.name)) score += 5;
    if (/(?:keyword|search|query)/i.test(field.name)) score += 3;
    if (/(?:搜索|搜尋|search|查詢|关键词)/i.test(field.hint || '')) score += 2;
    if (field.type === 'hidden') score -= 20;
    if (field.type === 'password') score -= 30;
    return score;
  }

  function findDomSearchForm(doc, base) {
    let forms = [];
    try { forms = Array.from(doc.querySelectorAll('form')); } catch (e) {}
    let best = null, bestScore = -1;
    for (let i = 0; i < forms.length; i++) {
      const form = forms[i];
      const method = String(form.getAttribute('method') || 'GET').toUpperCase();
      if (method !== 'GET' && method !== 'POST') continue;
      const rawAction = form.getAttribute('action') || '';
      if (/^javascript:/i.test(rawAction)) continue;
      const action = absUrl(rawAction || base, base, {});
      if (!action || !sameSite(action)) continue;
      const fields = formFields(form);
      let keywordName = '', keywordScore = -1;
      for (let fi = 0; fi < fields.length; fi++) {
        const score = searchFieldScore(fields[fi]);
        if (score > keywordScore) { keywordScore = score; keywordName = fields[fi].name; }
      }
      if (!keywordName || keywordScore <= 0) continue;
      let score = keywordScore;
      const hint = String((form.getAttribute('class') || '') + ' ' + (form.getAttribute('id') || '') + ' ' +
        (form.getAttribute('role') || '') + ' ' + (form.getAttribute('aria-label') || '')).toLowerCase();
      if (/search|搜索|搜尋/.test(hint)) score += 5;
      if (/search|搜索|搜尋/.test(action)) score += 2;
      if (/login|register|signup|signin|comment|登录|注册|评论/.test(action + ' ' + hint)) score -= 10;
      if (score > bestScore) {
        best = { kind: 'form', method: method, action: action, fields: fields, keywordName: keywordName, base: base };
        bestScore = score;
      }
    }
    return best;
  }

  function findScriptSearchForm(html, base) {
    const re = /<form\b[\s\S]*?<\/form>/gi;
    let best = null, bestScore = -1, m;
    while ((m = re.exec(String(html || '')))) {
      const snippet = m[0];
      if (!/encodeURIComponent\s*\(/i.test(snippet)) continue;
      const open = (snippet.match(/<form\b[^>]*>/i) || [''])[0];
      const attrs = tagAttrs(open);
      const method = String(attrs.method || 'GET').toUpperCase();
      if (method !== 'GET' && method !== 'POST') continue;
      const pm = snippet.match(/["'](\/[^"']*|https?:\/\/[^"']*)["']\s*\+\s*encodeURIComponent\s*\(/i);
      if (!pm) continue;
      const fields = [];
      const inputRe = /<input\b[^>]*>/gi;
      let im;
      while ((im = inputRe.exec(snippet))) {
        const a = tagAttrs(im[0]);
        if (!a.name || String(a.type || 'text').toLowerCase() !== 'hidden') continue;
        fields.push({ name: a.name, value: a.value || '', type: 'hidden' });
      }
      let score = 3;
      if (/search|搜索|搜尋|keyword/i.test(snippet)) score += 3;
      if (/^\/(?:s|search|search\.php|search\/)/i.test(pm[1])) score += 2;
      if (score > bestScore) {
        best = { kind: 'script', method: method, actionPrefix: pm[1], actionSuffix: '', fields: fields, base: base };
        bestScore = score;
      }
    }
    return best;
  }

  function buildSearchRequest(config, keyword, page) {
    const fields = [];
    for (let i = 0; i < (config.fields || []).length; i++) {
      fields.push({ name: config.fields[i].name, value: config.fields[i].value });
    }
    let target = '';
    if (config.kind === 'script') {
      target = absUrl(config.actionPrefix + encodeURIComponent(keyword) + (config.actionSuffix || ''), config.base, {});
    } else {
      let replaced = false;
      for (let i = 0; i < fields.length; i++) {
        if (fields[i].name === config.keywordName) { fields[i].value = keyword; replaced = true; }
      }
      if (!replaced) fields.push({ name: config.keywordName, value: keyword });
      target = config.action;
    }
    if (!target || !sameSite(target)) throw Park.error('CONFIG', '搜索地址无效');
    if (page > 1) {
      let hasPage = false;
      for (let i = 0; i < fields.length; i++) {
        if (/^(?:page|p|pg|page_no|page_num|pageNo|pageNum)$/i.test(fields[i].name)) hasPage = true;
      }
      if (!hasPage) fields.push({ name: 'page', value: String(page) });
    }
    if (config.method === 'GET') {
      let u;
      try { u = new URL(target); } catch (e) { throw Park.error('CONFIG', '搜索地址无效'); }
      for (let i = 0; i < fields.length; i++) u.searchParams.set(fields[i].name, fields[i].value);
      return { url: u.href, method: 'GET', headers: {}, body: null, referer: config.base };
    }
    const body = fields.map(function (f) {
      return encodeURIComponent(f.name) + '=' + encodeURIComponent(f.value);
    }).join('&');
    return {
      url: target, method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body, referer: config.base
    };
  }

  async function searchConfigFor(api) {
    const urls = [];
    try { urls.push(pageUrl(FEEDS[0].url, 1)); } catch (e) {}
    if (SITE.homepage) urls.push(SITE.homepage);
    const seen = {};
    const searchPages = [];
    let firstError = null, anyOk = false;
    for (let i = 0; i < urls.length; i++) {
      if (!urls[i] || seen[urls[i]]) continue;
      seen[urls[i]] = 1;
      let res;
      try {
        res = await fetchText(api, urls[i], {});
        anyOk = true;
      } catch (e) {
        if (!firstError) firstError = e;
        continue;
      }
      const doc = parseDoc(res.body);
      let config = doc ? findDomSearchForm(doc, res.url) : null;
      if (!config) config = findScriptSearchForm(res.body, res.url);
      if (config) return config;
      if (doc) {
        let anchors = [];
        try { anchors = Array.from(doc.querySelectorAll('a[href]')); } catch (e) {}
        for (let ai = 0; ai < anchors.length; ai++) {
          const href = absUrl(anchors[ai].getAttribute('href'), res.url, {});
          if (!href || href === urls[i] || seen[href]) continue;
          if (!sameSite(href)) continue;
          let u;
          try { u = new URL(href); } catch (e) { continue; }
          const label = String(textOf(anchors[ai]) || anchors[ai].getAttribute('title') || '').trim();
          if (/^(?:搜索|搜尋|search)$/i.test(label) ||
              (/(?:^|\/)(?:search|so)(?:\.php)?(?:\/|$)/i.test(u.pathname) &&
                !/[?&](?:authorid|uid|fid|tid|page)=/i.test(u.search)) ||
              /[?&](?:search|q|keyword)=/i.test(u.search)) {
            if (searchPages.indexOf(href) < 0) searchPages.push(href);
          }
        }
      }
    }
    for (let i = 0; i < searchPages.length && i < 4; i++) {
      if (seen[searchPages[i]]) continue;
      seen[searchPages[i]] = 1;
      let res;
      try { res = await fetchText(api, searchPages[i], {}); }
      catch (e) { continue; }
      const doc = parseDoc(res.body);
      let config = doc ? findDomSearchForm(doc, res.url) : null;
      if (!config) config = findScriptSearchForm(res.body, res.url);
      if (config) return config;
    }
    if (!anyOk && firstError) throw firstError;
    return null;
  }

  async function searchImpl(api, args) {
    args = args || {};
    const keyword = String(args.keyword || '').trim();
    const page = Math.max(1, parseInt(args.page, 10) || 1);
    if (!keyword) return { items: [], page: page, hasNext: false };
    if (keyword.length > 200) throw Park.error('CONFIG', '搜索词过长');
    let req;
    if (typeof args.cursor === 'string' && /^https?:\/\//i.test(args.cursor)) {
      const cursorUrl = absUrl(args.cursor, SITE.homepage, {});
      if (!cursorUrl || !sameSite(cursorUrl)) throw Park.error('CONFIG', '搜索翻页地址无效');
      req = { url: cursorUrl, method: 'GET', headers: {}, body: null };
    } else {
      const config = await searchConfigFor(api);
      if (!config) return { items: [], page: page, hasNext: false };
      req = buildSearchRequest(config, keyword, page);
    }
    const headers = Object.assign({}, req.headers || {});
    if (req.referer) headers.Referer = req.referer;
    const res = await fetchText(api, req.url, {
      method: req.method,
      headers: headers,
      body: req.method === 'POST' ? (req.body || '') : undefined,
      readOnly: req.method === 'POST'
    });
    const doc = parseDoc(res.body);
    if (!doc) throw Park.error('PARSE', '页面解析失败');
    let items = detectGroup(doc, res.url);
    if (!items.length) items = detectFallbackItems(doc, res.url);
    if (ID_SALT) {
      for (let i = 0; i < items.length; i++) items[i].id = withIdSalt(items[i].id);
    }
    const next = findNext(doc, res.url);
    const out = { items: items.slice(0, 80), page: page, hasNext: false };
    if (next) { out.hasNext = true; out.cursor = next; }
    return out;
  }

  async function filterOptionsImpl(api, request) {
    if (!request || request.scope !== 'feed' || request.filter !== 'category') return [];
    let feed = FEEDS[0];
    for (let i = 0; i < FEEDS.length; i++) if (FEEDS[i].key === request.feed) { feed = FEEDS[i]; break; }
    const res = await fetchText(api, pageUrl(feed.url, 1), {});
    const doc = parseDoc(res.body);
    if (!doc) throw Park.error('PARSE', '页面解析失败');
    return discoverCategories(doc, res.url);
  }

  async function initImpl(api) {
    // r18.clickme.net's age gate is a JS overlay whose "enter" button only
    // writes this cookie. Setting it directly makes the site work without
    // depending on the overlay's script, including in Hentai-Park's browser.
    if (hostOf(SITE.homepage || '') === 'r18.clickme.net') {
      try {
        if (api && api.cookies && typeof api.cookies.set === 'function') {
          await api.cookies.set('https://r18.clickme.net/', { isProhibit: 'true' });
        }
      } catch (e) {}
    }
  }

  const methods = {
    feed: function (key, args) { return feedImpl(this, key, args); },
    search: function (args) { return searchImpl(this, args); },
    detail: function (id, preview) { return detailImpl(this, id, preview); },
    init: function () { return initImpl(this); }
  };
  if (SITE.categories !== false) {
    methods.filterOptions = function (request) { return filterOptionsImpl(this, request); };
  }
  if (SITE.kind === 'video') {
    methods.webVideo = function (id) { return webVideoImpl(this, id); };
  } else {
    methods.chapter = function (id, chapterId) { return chapterImpl(this, id, chapterId); };
  }
  Park.register(Object.assign({}, SITE.manifest, methods));
})();
