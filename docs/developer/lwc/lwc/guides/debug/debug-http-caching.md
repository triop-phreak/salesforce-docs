---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eca9d2664c20db945f0ec8b23b5d2edbff1c67b9f50a91592eb2417df116ae3
title: HTTP Caching for Custom Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/debug/debug-http-caching.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/debug-http-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccd079cf5b5020bc5f46bf04f0cfb836dc7499178d6a5a7ae41a364946a2bee7
products:
  - Salesforce Platform
---
# HTTP Caching for Custom Components

Salesforce caches the latest version of a component with an HTTP cache using a time to live (TTL) of 5 minutes, or up to 10 minutes with the [stale-while-revalidate](https://web.dev/articles/stale-while-revalidate) directive. HTTP caching of your components means that your code changes can take up to 10 minutes to display in the UI. This directive applies to all supported browsers except Safari. The browser continues to serve the file from the cache after it has expired, while simultaneously requesting a new copy.

To see component updates without a delay during debugging or testing, [enable debug mode](https://developer.salesforce.com/docs/platform/lwc/debug/debug-mode-enable.md).

**note:** The **Enable secure and persistent browser caching to improve performance** option in the Session Settings setup page has no impact on HTTP caching for custom components.

## Requests for the Latest Component Version

After Lightning Experience has been bootstrapped, the component definition is served from the cache if it's preloaded during bootstrapping. Otherwise, the browser requests the latest version of a component definition. The server responds with a [302 redirect](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/302) to the specific version of the component.

To view the redirect in Chrome DevTools, go to the [Headers tab](https://developer.chrome.com/docs/devtools/network/#details) on the Network panel. A request URL with a redirect contains the `uid=LATEST` parameter and has a status code of 302. For example:

```javascript
https://lng-dev-ed.lightning.force.com/auraCmpDef?_au=zrAD0qv6qvYSMksnSeQhvg&_c=false
&_density=VIEW_ONE&_ff=DESKTOP&_l=true&_l10n=en_US&_lrmc=-386269907&_style=1474136371
&aura.app=markup://one:one&aura.mode=PROD&adminsuccess=init
&one=lexOnboardingManagerService,maskContainer,onePreloads,sidebarWrapper
&runtime_iag_core=onboardingManager&_uid=LATEST
```

The redirect points to the following URL that contains a `uid=117337808` parameter and has a status code of 200. For example:

```javascript
https://lng-dev-ed.lightning.force.com/auraCmpDef?_au=zrAD0qv6qvYSMksnSeQhvg&_c=false
&_density=VIEW_ONE&_ff=DESKTOP&_l=true&_l10n=en_US&_lrmc=-386269907&_style=1474136371
&_uid=117337808&adminsuccess=init
&aura.app=markup://one:one&aura.mode=PROD&one=sidebarWrapper,lexOnboardingManagerService,onePreloads,maskContainer
&runtime_iag_core=onboardingManager
```

Since the component version can change at any time, the redirect ensures that the your browser receives the latest version of the component.

## Caching Directives for Custom Components

Custom components return the [`Cache-Control` HTTP header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control) with the following response directives.

```
private,max-age=300,stale-while-revalidate=300
```

- `private`- Indicates that the response can be stored only in a private cache, such as a local cache in a browser.
- `max-age=300` - Indicates that the response remains fresh until 300 seconds after the response is generated. Indicates that caches can store this response and reuse it for subsequent requests while it's fresh.
- `stale-while-revalidate=300` - Indicates that the cache can reuse a stale response while it revalidates it to a cache.

`stale-while-revalidate` allows the browser or the CDN to continue to serve the file from cache after it has expired (for the next 5 minutes) while it requests a new copy of the component. Therefore, the browser can be up to 10 minutes out of sync with the server for the given component. This directive applies to [all supported Lightning Experience browsers](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-supported-browsers.html) except Safari.

The caching header doesn't apply to components in [debug mode](https://developer.salesforce.com/docs/platform/lwc/debug/debug-mode-enable.md).

**See Also**

- [Salesforce Developers' Blog: Our Detailed Plan to Improve Lightning Experience Performance](https://developer.salesforce.com/blogs/2023/09/our-detailed-plan-to-improve-lightning-experience-performance)

- [MDN Web Docs: HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching)
