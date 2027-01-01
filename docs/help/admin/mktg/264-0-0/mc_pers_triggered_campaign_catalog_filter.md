---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce7231ed5cc2aef102131a953ef918629fbb88605d4c2936aa4e8d3e305efead
title: Catalog Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_triggered_campaign_catalog_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_catalog_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6df9f2a1ce67c05fe7b85f425c10c98b016e72c47f7275ed1216c9f0c6fc9ab
description: A catalog filter is based on the catalog attributes and dimensions that you’ve assigned to the item type.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Catalog Filters

A catalog filter is based on the catalog attributes and dimensions that you’ve assigned to the item type.

You can add a catalog filter when creating certain triggered campaign types.

A trigger item must meet all the selected catalog filters before the trigger activates. The filters and values that you can enter are based on your catalog objects.

 
| Catalog Filter | Description |
| --- | --- |
| Average Rating | The average customer rating for the item is or isn’t at least, between, or at most the rating that you enter. |
| Price | The item price is or isn’t at least, between, or at most the price that you enter. |
| Custom Field | The custom attribute’s value is or isn’t the value that you enter. Depending on your catalog setup, you can include other catalog objects as filters. For more information, see [Catalog Objects](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object.htm&release=264.0.0&type=5 "Catalog objects and their relationships define the structure of your catalog. Personalization uses catalog objects to interpret and understand customer engagement and affinities. Examples of catalog objects include products, articles, blog posts, categories, brands, styles, and features. Personalization includes several built-in catalog objects, and you can create custom ones to meet your specific needs."). |

#### See Also

- [Create a Triggered Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_triggered_campaign_create.htm&release=264.0.0&type=5 "Use a triggered campaign to launch a journey when a specific action or event occurs. For example, send a promotion to a shopper who spent time viewing a product but didn’t purchase. You can recommend unread articles or products to a visitor who has spent more than 5 minutes reading about a topic. You can remind new users to complete onboarding steps, or alert sales reps when target prospects spend a certain amount of time on your site. When creating a triggered campaign, you can define when to trigger the campaign, which users to target, and which experiences to deliver.")