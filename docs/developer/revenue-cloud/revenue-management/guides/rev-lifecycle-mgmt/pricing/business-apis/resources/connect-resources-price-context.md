---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dd66cad145c027f673d28dfa6c737af5291cc3a81b40b6bd5da4abecaa5a0bc
title: Price Context (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/resources/connect-resources-price-context.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-price-context.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b527d1f5ab4919e3cb23be41e2c53a982677b4cd9c75007bff18c762a649ad35
products:
  - Revenue Cloud
---

# Price Context (POST)

Perform a pricing request by using the instance ID of a context.

If price waterfall is disabled from Salesforce Pricing Setup in your org, this API doesn't return the waterfall details. You can use the [Price Waterfall API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_pricing_waterfall_fetch.htm) to retrieve the waterfall details if price waterfall persistence is enabled in Salesforce Pricing Setup.

## Resource


```nolang
/connect/core-pricing/price-contexts/{contextid}
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/core-pricing/price-contexts/{0U3RM00000000SR0AY}
```

## Available Version

60.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang

{
    "configurationOverrides": {
       "skipWaterfall": true,
       "useSessionScopedContext": true,
       "persistContext": true,
       "taggedData": false
    }
    "procedureName": "ES1"
}

```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configuration​Overrides`|[Configuration Override Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-configuration-override-input.md)|Parameters to override pricing configuration.|Optional|60.0|
|`procedure​Name`|String|Name of the pricing procedure.|Optional|60.0|

## Response Body for POST

[Pricing Response](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-pricing-response.md)

