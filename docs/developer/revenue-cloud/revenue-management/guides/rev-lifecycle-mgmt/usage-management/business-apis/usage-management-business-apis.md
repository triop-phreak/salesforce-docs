---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa7bf6eeb5ad8d969873a6e98962d79267d1f8fac286a3b2686dff6dbe3cda08
title: Usage Management Business APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/usage-management-business-apis.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/usage-management-business-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 619e232be1347ddbbc0cc403a6d1f52f249aa485cdd3a88184201daa3f5d788b
products:
  - Revenue Cloud
---

# Usage Management Business APIs

Use the Usage Management Business APIs to get details of a usage-based product that’s associated with an asset, an order item, or a quote line item.

This table lists the available Usage Management resources.

|Resource|Description|
|--------|-----------|
|[`/asset-management/assets/{assetId}/usage-details`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-asset-usage-details.md) (GET)|Get details of a usage-based product associated with an asset. This covers details of grants, resources, and configured rates for the product, including negotiated rates in case of a rate override.|
|[`/commerce/sales-orders/line-items/{orderItemId}/usage-details`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-order-usage-details.md) (GET)|Get details of a usage-based product associated with an order item.|
|[`/commerce/quotes/line-items/{quoteLineItemId}/usage-details`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-quote-usage-details.md) (GET)|Get details of a usage-based product associated with a quote line item.|
|[`/revenue/usage-management/binding-objects/{bindingObjectId}/actions/usage-details`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-retrieve-binding-object-details.md) (GET)|Get details of grants, resources, rates, and any configured policies for a specified binding object.|
|[`/revenue/usage-management/consumption/actions/trace`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-consumption-traceabilities.md) (POST)|Get a comprehensive breakdown of overage charges and resource drawdown, enabling you to view information that's applicable to specific invoice lines.|
|[`/revenue/usage-management/usage-products/actions/validate`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-usage-product-validation.md) (POST)|Validate cross-object relationships and business rules for usage-based products.|

-   **[Resources](https://developer.salesforce.com/docs/revenue/revenue-management/guide/usage-management-business-apis-resources.md)**  


    Learn more about the available Usage Management API resources.

-   **[Request Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/usage-management-business-apis-requests.md)**  


    Learn more about the available request bodies of Usage Management APIs.

-   **[Response Bodies](https://developer.salesforce.com/docs/revenue/revenue-management/guide/usage-management-business-apis-responses.md)**  


    Learn more about the available response bodies of Usage Management APIs.


**See Also**  


-   [*Connect REST API Developer Guide*: Introduction](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)

