---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 481757fd48a87a2ae113c9080e5b64a2c5ba9f14e81fc6ee90696cc975a29c41
title: Routing and Navigation in LWR on Node.js
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/lwr/guides/lwr-routing.md
canonical_url: https://developer.salesforce.com/docs/platform/lwr/guide/lwr-routing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72395d5dc39629fddbea7a15083b77957e53e9bed32969828c54f521a2a4394b
products:
  - Salesforce Platform
---
# Routing and Navigation in LWR on Node.js

What’s web routing about and why does it matter? Should I care about routing in my single page application (SPA)?

The short answer is yes. A **route** is a way to connect a URL for a web page (that is, a request path) with the resource to be served for that request. Routes are integral to letting users:

- Share and bookmark links to parts of your site.
- Use the browser's "back," "forward," and "refresh" buttons.
- Open pages in new windows or tabs.

Routing can be simple, but LWR also supports sophisticated routing configurations. For example, LWR supports dynamic routes and complex content querying to handle scenarios such as [pagination](https://developer.mozilla.org/en-US/docs/Web/CSS/Layout_cookbook/Pagination).

For your LWR on Node.js site, you can control routing in two ways:

## Server-side routing

If your app uses server-side routing to manage page navigation, the user's entire webpage is reloaded before they can see the new page. In theory, the more complex your webpages are, the longer it takes for those pages to load from scratch. As a result, server-side routing is appropriate for simple routing needs.

Check out [Server-Side Routing](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-routing-server.md) to learn more.

## Client-side routing

If your app uses client-side-routing, the browser changes the current URL and updates the UI of the current webpage as needed. Instead of reloading the entire page from scratch (like server-side routing), the browser may only reload certain elements on the page.

Client-side routing enables single-page applications (SPAs), and you can use it in conjunction with server-side routing. To learn more, see [Client-Side Routing](https://developer.salesforce.com/docs/platform/lwr/guide/lwr-routing-client-overview.md).
