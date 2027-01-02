---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5906adf200f5c9775ca0fe0c26feba691db229fb6ead8a13f9394a87cc2078e1
title: Quote Line Item Usage Details (GET)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/resources/connect-resources-quote-usage-details.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-quote-usage-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c43b7caf54c129ef55990344edc0ae631ee199901f6639cb351a293526821f3f
products:
  - Revenue Cloud
---

# Quote Line Item Usage Details (GET)

Get details of a usage-based product associated with a quote line item.

Here are the details that this API returns.

-   Grants and resources for the product, if rates aren’t configured.
-   Grants, resources, and any configured rates for the product. The rates are returned by the [Rate Plan (GET) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_get_rate_plan.htm).
-   Resources that include grants, if applicable, and any negotiated rates for the product in case of a rate override request.

This API doesn't return binding target rates. Use the [Binding Object Usage Details API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_retrieve_binding_object_details.htm) to retrieve binding target rates.

## Resource


```nolang
/commerce/quotes/line-items/{quoteLineItemId}/usage-details
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/quotes/line-items/{0QLXXXXXXXXXXXABC}/usage-details
```

## Available Version

62.0

## HTTP Methods

GET

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`effectiveDate`|String|Date that's used to search for the applicable rate card entries.|Optional|62.0|
|`optionalFields`|String[]|Custom fields that you can use to query these objects. [QuoteLineRateCardEntry](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_quotelineratecardentry.htm); or [QuoteLineRateAdjustment](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_quotelinerateadjustment.htm).|Optional|62.0|

## Response Body for GET

[Usage Details](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-usage-detail-output.md)

