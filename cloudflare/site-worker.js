// Runs only for /api/*, /index.html and for requests that matched no static file or
// _redirects rule. Static files themselves are served directly from dist/.

export default {
    async fetch(request, env) {
        const url = new URL(request.url);

        if (url.pathname.startsWith('/api/')) {
            return env.API.fetch(request);
        }

        if (url.pathname === '/index.html') {
            return Response.redirect(new URL('/' + url.search, url), 301);
        }

        // html_handling is "none": / is served from index.html, /dir and /dir/
        // are 301'd to /dir/index.html, and /foo is 301'd to /foo.html (the forms
        // canonicals and sitemap.xml use) so Google sees one URL per page.
        if (request.method === 'GET' || request.method === 'HEAD') {
            // Every page advertises a Markdown twin at <page>.md with
            // <link rel="alternate">. The files are generated into _md/.
            if (url.pathname.endsWith('.md')) {
                const twin = await env.ASSETS.fetch(new URL(`/_md${url.pathname}`, url));
                if (twin.ok) {
                    return new Response(request.method === 'HEAD' ? null : twin.body, {
                        headers: {
                            'content-type': 'text/markdown; charset=utf-8',
                            // An alternate of the HTML page, not a page in its own right.
                            link: `<${url.origin}${url.pathname.replace(/\.md$/, '.html')}>; rel="canonical"`,
                            'x-robots-tag': 'noindex',
                            'cache-control': 'public, max-age=3600',
                            'x-content-type-options': 'nosniff',
                        },
                    });
                }
            } else if (url.pathname === '/') {
                const res = await env.ASSETS.fetch(new Request(new URL('/index.html', url), request));
                if (res.ok || res.status === 304) return res;
            } else {
                const dir = url.pathname.replace(/\/$/, '');
                const candidates = url.pathname.endsWith('/') ? [`${dir}/index.html`] : [`${dir}.html`, `${dir}/index.html`];
                for (const path of candidates) {
                    const res = await env.ASSETS.fetch(new Request(new URL(path, url), { method: 'HEAD' }));
                    if (res.ok) return Response.redirect(new URL(path + url.search, url), 301);
                }
            }
        }

        const notFound = await env.ASSETS.fetch(new URL('/404.html', url));
        return new Response(request.method === 'HEAD' ? null : notFound.body, {
            status: 404,
            headers: notFound.headers,
        });
    },
};
