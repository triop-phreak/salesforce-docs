---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59e74491b19be3f553b6f183d6b94b0a861a4981c3f637522b0a8ec531b4ff34
title: Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/business-apis.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/business-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33651f762b2dd9eed00675b4a41d0027494ab1bd41b0425279536b61b2e66a11
products:
  - Industry Solutions
---
# Business APIs

Use the Penny Perfect Pricing Business APIs to get instant, penny-perfect pricing for advanced order line items.

You can access the Penny Perfect Pricing Business APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs. To understand the architecture, authentication, rate limits, and how the requests and responses work, see the [Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm).

The Penny Perfect Pricing Business APIs include:

- [Resources](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/resources.md)—The Penny Perfect Pricing resources and the endpoints they support.
- [Request Bodies](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/request-bodies.md)—The request body representations that the resources accept.
- [Response Bodies](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/response-bodies.md)—The response body representations that the resources return.

Penny Perfect Pricing works with these APIs:

- To get instant pricing for order line items, use the [Get Instant Price API](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/get-instant-price.html).
- To calculate prices, see [Pricing (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_headless.htm).
- To set up pricing data, insert External Pricing Key Value and External Pricing Key Value Tiers records with the standard [Bulk API](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm).
- To place an order using the calculated prices, use the [Place Order API](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/place-order.html).
- To flatten the account hierarchies of accounts under an internal organization unit, use the [Flatten Account Internal Organization Unit Hierarchy API](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/resources/flatten-account-iou-hierarchy.md).
