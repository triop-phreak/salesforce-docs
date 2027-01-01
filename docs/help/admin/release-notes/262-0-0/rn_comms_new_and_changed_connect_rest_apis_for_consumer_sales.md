---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78adf1e983709162ffa3f6320a62e00f4fb605d695e56d67007a1b1e3a0f2eb4
title: New and Changed Connect REST APIs for Consumer Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_new_and_changed_connect_rest_apis_for_consumer_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_and_changed_connect_rest_apis_for_consumer_sales.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1644ad587a400cf6346ca04758e5bac7ccedc1c7fdf0c1fa7fffcf0e515ccf32
description: Use the new and changed resources available with Consumer Sales to address your business requirements.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Connect REST APIs for Consumer Sales

Use the new and changed resources available with Consumer Sales to address your business requirements.

Get the details of a promotion and update a promotion record.

Make a GET request to the new `/global-promotions-management` resource.

Request parameter: promotionId

Get eligible promotions and their associated rewards for a cart and its line items.

Make a GET request to the new `/global-promotions-management` resource.

Get eligible promotions for line items within a quote or an order.

Make a PUT request to the new `/``get-eligible-promotions` resource.

Request parameter: salesTransactionId

Response body: Get Eligible Promotions

#### See Also

- [Developer Guide: _Promotion Details_](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_unified_promotion_details.htm)
- [Developer Guide: _Eligible Promotions List_](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_eligible_promotions.htm)
- [Developer Guide: _Get Eligible Promotions_](https://developer.salesforce.com/docs/atlas.en-us.260.0.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_get_eligible_promotions.htm)