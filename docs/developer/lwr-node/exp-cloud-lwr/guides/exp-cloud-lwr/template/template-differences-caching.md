---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 501c4a0b9a1f747b1042b58236621e1ff36fbbf751f46360c6030d1e750f366d
title: Caching Policy in LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/template/template-differences-caching.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/template-differences-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c30f59899b950bba3b632170d461ed21b1b845b9b99896f202c50aa624d8b811
products:
  - Experiences
---

# Caching Policy in LWR Sites

LWR sites in Experience Cloud make heavy use of caching to improve performance and scalability on the live site. Except for the initial document request and data API calls, all requests required to load a page are HTTP cacheable.

When the site is published, the JavaScript resources are generated and persisted, and then served at runtime as static, immutable, and cacheable resources.

Any resource is publicly cacheable, provided it’s accessible through a public page in the site. If the Salesforce content delivery network (CDN) is enabled, publicly cacheable resources are cached in the CDN to further improve performance.

See [Serve Your Experience Cloud Site with the Salesforce Content Delivery Network (CDN)](https://help.salesforce.com/articleView?id=domain_mgmt_salesforce_cdn.htm) in Salesforce Help.

This table provides more detailed information about caching time to live (TTL) values.

|Resource|HTTP Caching Policy|Description|
|--------|-------------------|-----------|
|Generated framework scripts, views, and components|150 days|The site’s framework scripts, views, and components are generated and persisted when the site is published. If its contents change, the resource URL changes, which wipes the cache when the site is republished.|
|HTML document|1 minute|HTML document caching is enabled only for orgs configured with Salesforce's CDN. See [Enable CDN to Load Applications Faster](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/perf_cdn.htm).<br/>Salesforce first-party CDNs cache HTML document responses for 60 seconds. To prevent downstream impact, the response from the CDN has the cache headers set to private, must-revalidate, and max-age of 0.<br/>However, HTML document caching is disabled while a site is being published. We recommend publishing your site during off-peak hours to avoid serving a stale HTML document during the window of time after the site is published but before the max-age TTL expires.|
|Permissions|5 minutes|Permissions scoped modules (`@salesforce/userPermission/` and `@salesforce/customPermission/`) aren’t included in the HTML. Instead, they’re fetched as separate resources. These resources are cacheable for 5 minutes on a per-user basis.|
|Org assets|1 day|Requests to Salesforce static resources (`@salesforce/staticResource/`) and content assets (`@salesforce/contentAsset/`) have max-age cache headers set to 1 day.|

