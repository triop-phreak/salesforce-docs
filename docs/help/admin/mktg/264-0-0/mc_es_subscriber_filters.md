---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a80af415d5ae181298b83a881a12fdfdf003f7affd410388747d810ee3e00547
title: Subscriber Filters in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_subscriber_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscriber_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a45f87844d14965df375a2d5f26eedf508143f42277a54bce28da90ca33460ff
description: Use a subscriber filter in Marketing Cloud Engagement Setup to give business units access to communicate with subscribers.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Subscriber Filters in Marketing Cloud Engagement

Use a subscriber filter in Marketing Cloud Engagement Setup to give business units access to communicate with subscribers.

Engagement stores subscribers that are in an Enterprise 2.0 account in the parent account, regardless of which business unit imports them. A filter, defined by the admin for each business unit, controls access to the subscribers for child accounts. The filter selects subscribers for a business unit based on values in the subscriber attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note In an Enterprise 2.0 account, you can create subscriber attributes only in the parent account.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_tip.png)

Tip Create subscriber filters that use multiple subscriber fields. For example, if you create a yes or no field for each of the business units, a single subscriber can satisfy multiple filters.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_example.png)

Example Northern Trail Outfitters uses business units that serve the north and south regions, so their marketing specialist creates filters for each region. The filter selects subscribers based on the value of the region attribute. Each region is further divided by departments, so the marketing specialist also creates a filter for each department.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_example.png)

Example Northern Trail Outfitters opens branches in different regions of the country. Their marketing specialist creates a list by using a subscriber filter for each region. The specialist could also create a list based on subscriber attributes, such as when customers made purchases. Using both a subscriber filter and the list, the specialist could target subscribers who have made a purchase within the last month in a specific region.

#### See Also

- [All Subscribers List in Email Studio](https://help.salesforce.com/articleView?id=mktg.mc_es_all_subscribers_list.htm&language=en_US)
- [Subscriber Filter Unsubscribe Settings](https://help.salesforce.com/articleView?id=mktg.mc_es_enterprise_2_0_and_business_units.htm&language=en_US)