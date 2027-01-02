---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ef929f87956d838a299e419709be57b586062646cd253548297b806fae1583c
title: ConnectApi.SiteSearchItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-site-search-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-site-search-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 467a98bcb7c8c79179cf5f2d81e26d6a6e890d4949816f57d59cf41d99a0b85e
products:
  - Salesforce Platform
---

# ConnectApi.SiteSearchItem

Site search result item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contentReference`|String|Content reference field, which is the route developer name for a site page or a content key for a content detail page.|54.0|
|`contentType​DeveloperName`|String|Developer name of the content type of the site search result item.|54.0|
|`highlightedSnippet`|String|Text snippet that contains the query term.|54.0|
|`id`|String|ID of the site search result item.|54.0|
|`pageType`|[`ConnectApi.ConnectSitesPageType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectsitespagetype)|Type of site search result item. Values are:<ul><li>`ContentPage`</li><li>`SitePage`</li></ul>|54.0|
|`title`|String|Title of the site search result item.|54.0|

**See Also**  


-   [ConnectApi.SiteSearchResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-site-search-result.md)

