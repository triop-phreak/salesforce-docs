---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8c29fb65d776b5ab78009ec00ea43a1735ac4a8d37fa875e8758ca598b646f8
title: New and Updated Connect REST APIs for Promotions (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_new_connect_api_resource_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_new_connect_api_resource_promotions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a869ead3591c31ace14ecbeb366b3b0c2aa2a4c316cb6b1d94a6fd7c503096e
description: Simplify the sales workflow by verifying and applying discounts accurately by using details of eligible promotions.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Updated Connect REST APIs for Promotions (Beta)

Simplify the sales workflow by verifying and applying discounts accurately by using details of eligible promotions.

Retrieve eligible promotions for specific line items within a quote or an order

Make a POST request to the `/revenue/transaction-management/sales-transactions/actions/get-eligible-promotions` resource.

New request body: Get Promotions Info Input

New response body: Eligible Promotions List

## Changed Connect REST API Request Bodies

The request bodies of Categories List, Category Details, Guided Selection, Products List, and Global Search APIs of Product Discovery have changes to use applicable promotions.

Category Details Input, Category List Input, Guided Selection Input, Product List Input, and Products Search Input

These request bodies have this new property.

- `usePromotions`—Indicates whether to fetch eligible promotions from Global Promotion Management (GPM) for the requested category and its products.

## Changed Connect REST API Response Bodies

The response bodies of Categories List, Category Details, Guided Selection, Products List, and Global Search APIs of Product Discovery have changes to fetch applicable promotions.

CPQ Base List, CPQ Base Details, and Guided Selection

These response bodies have this new property.

- `eligiblePromotions`—Specifies the details of applicable promotions for the requested category and its products. This property is visible within the `result` property node.

#### See Also

- [_Revenue Cloud Developer Guide_: Get Eligible Promotions (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_get_eligible_promotions.htm)
- [_Revenue Cloud Developer Guide_: Product Discovery Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_discovery_business_apis.htm)