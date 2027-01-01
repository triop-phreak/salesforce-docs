---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b37caffc83f34ad25765b83bb6d3d335272af005d5dfab2574f77ba73c871379
title: Optimize Page Designer Performance with Fingerprint Caching
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_6_page_designer_cache.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_6_page_designer_cache.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9848702b0eb7d7cd01d0a10e1fca11c534e5aece89fe46a8cc935062ea9ad1e8
description: Use a new caching mechanism for the fingerprint calculation in Page Designer. This change significantly reduces the load time for pages and components without visibility rules, enhancing the overall user experience.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Optimize Page Designer Performance with Fingerprint Caching

Use a new caching mechanism for the fingerprint calculation in Page Designer. This change significantly reduces the load time for pages and components without visibility rules, enhancing the overall user experience.

**How:** Developers can review and adjust the cache duration setting for the fingerprint calculation. By default, the cache is set to 300 seconds for pages and components without visibility rules. This setting is located in the Page Designer configuration.

#### See Also

- [Page Designer Caching](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-dev-for-page-designer.html#page-designer-caching)