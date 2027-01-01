---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f415ce2a6ba0ef1cfb5ee93890e5911bed388777f61fae2508317910a3fcf590
title: Differences in Behavior in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-differences.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ab48a9ca4537e5f2a7f4f5c74e2ac0636b6df0aadb467fa51caf1e050d9e665
products:
  - Experiences
---

# Differences in Behavior in LWR Sites

With LWR templates in Experience Cloud, some things work a little differently than with our Aura templates.

-   **[New Publishing Model for LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-publish.md)**  


    LWR sites in Experience Cloud take advantage of a new publishing paradigm, where components are frozen when the site is published and served statically at runtime.

-   **[Custom URL Paths in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-url.md)**  


    Unlike Aura sites, LWR sites in Experience Cloud support custom URL paths, meaning no more `/s` cluttering up your site’s URL—for example, `https://mycustomdomain.com/mypage`.

-   **[Lightning Web Security in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-locker.md)**  


    Instead of Lightning Locker, LWR sites in Experience Cloud use Lightning Web Security (LWS), the new security architecture for Lightning web components. LWS supports cross-namespace communication for Lightning web components, in addition to the usual security features that Lightning Locker provides. Cross-namespace communication lets you import components from other namespaces and use them via composition or extension.

-   **[Caching Policy in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-caching.md)**  


    LWR sites in Experience Cloud make heavy use of caching to improve performance and scalability on the live site. Except for the initial document request and data API calls, all requests required to load a page are HTTP cacheable.

-   **[Head Markup in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-markup.md)**  


    With LWR sites in Experience Cloud, you have complete control over the head markup included on the page. Now, when you open the Head Markup window, you can access this default markup.

-   **[Accessibility in LWR Sites](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-accessibility.md)**  


    LWR sites in Experience Cloud include several important accessibility features and best practices, such as screen reader support and F6 navigation.


