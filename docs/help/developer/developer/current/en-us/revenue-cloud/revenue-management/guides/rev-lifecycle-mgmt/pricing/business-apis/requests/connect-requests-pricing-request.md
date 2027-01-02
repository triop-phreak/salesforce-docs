---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b39b16408e243b3a98e4c098f744de117716139ddb780093d6bad02bca026298
title: Pricing Request Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-pricing-request.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-pricing-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bec0dee8f0cafdfbdeb1c0c87f7fe25c5dd1d0ab198b88d3e38c844bdcadd7ee
products:
  - Revenue Cloud
---

# Pricing Request Input

Input representation of a pricing request.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`configuration​Overrides`|[Configuration Override Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configuration-override-input.md)|Parameters to override pricing configuration.|Optional|60.0|
|`procedure​Name`|String|Name of the pricing procedure.|Optional|60.0|

