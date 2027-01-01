---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f460c10947439ca46ffd989224887ef85bba74edfb70de16b0b9f64ac3586ae8
title: Content Zone Handling Differences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_content_zone_handling_diffs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_content_zone_handling_diffs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92a63cfe23a8185c29a0b70ff473801d355b1edd7b9443cc8c8e715c78b8f524
description: How content zone handling is configured is different between the Marketing Cloud Personalization and Data 360 SDKs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Content Zone Handling Differences

How content zone handling is configured is different between the Marketing Cloud Personalization and Data 360 SDKs.

You can define content zones as objects or strings in Marketing Cloud Personalization. In the Data 360 Web SDK, however, content zones are used only inside pages types. Because it isn’t used for Data Cloud event translation, you can remove the source.contentZones field in sendEvent() calls.

When defining content zones for personalization, where decisions are rendered, you must include both name and selector values.

```javascript
// In sitemap page type configuration
{
  name: 'Product Detail Page',
  isMatch: () => /\/product\//.test(window.location.pathname),
  contentZones: [
    { name: 'hero_banner', selector: 'div#hero' },
    { name: 'recommendations', selector: 'div#recs-container' }
  ]
}
```