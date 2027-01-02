---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ee974f15294cab8db72491b5286627c6d1b06019df9f444e78b92d28f682a60
title: Revenue Insights Fields on Quote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/revenue-insights/standard-objects/revenue-insights-fields-on-quote.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/revenue-insights-fields-on-quote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba86d0b23a166ca4b45b7226eb84396f7e1eac051bfb84cd7239f58cce6be262
products:
  - Revenue Cloud
---

# Revenue Insights Fields on Quote

Standard fields extend the standard Quote object for use in Revenue Insights to represent information about revenue recommendations.

See [Quote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quote.htm) for fields on the platform object.

## Fields

### IsRevenueRecommendationEnabled

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Revenue Recommendation is enabled for the quote.

The default value is `false`. Available in API version 68.0 and later.
