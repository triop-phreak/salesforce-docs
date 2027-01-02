---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1251b71dad7496a76d02771cc8f391f61516abb51ec96e99e9f1e6abf20afc01
title: Configuration Override Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/requests/connect-requests-configuration-override-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configuration-override-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccb68468194bda80936fa8bf8ae586799cf14763a65d5f348011acb3b0138aa2
products:
  - Revenue Cloud
---

# Configuration Override Input

Input representation of the details to override for a Pricing API configuration.

## JSON Example


```nolang

    "configurationOverrides": {
         "skipWaterfall": true,
         "useSessionScopedContext": true,
         "persistContext": true,
         "referenceKey": "referenceKey-12345",
         "displayContext" : false,
         "taggedData": false,
         "isHighVolumeLineItems": false
    }

```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`discovery​Procedure`|String|Name of the discovery procedure to use to fetch the details of assets.|Optional|61.0|
|`display​Context`|Boolean|Indicates whether the context structure for pricing must be displayed (`true`) or not (`false`).|Optional|61.0|
|`isHighVolume​LineItems`|Boolean|Indicates whether the pricing API returns pricing details for more than 100 line items (`true`) or not (`false`).|Optional|63.0|
|`persist​Context`|Boolean|Indicates whether the context must be persisted as per the mapping (`true`) or not (`false`). If set to `true`, the user must have edit access to all sObject fields used in the context mapping.|Optional|60.0|
|`reference​Key`|String|Reference ID that a consuming workstream provides in the API to search for specific logs in the Pricing Operations Console.|Optional|63.0|
|`skip​Discovery`|Boolean|Indicates whether the discovery procedure must be skipped (`true`) or not (`false`).|Optional|61.0|
|`skip​Waterfall`|Boolean|Indicates whether the price waterfall must be skipped in the output response (`true`) or not (`false`).|Optional|60.0|
|`tagged​Data`|Boolean|Indicates whether the JSON data string can specify tags in the input instead of attributes (`true`) or not (`false`).|Optional|60.0|
|`useSession​Scoped​Context`|Boolean|Indicates whether a session scoped context must be created (`true`) or request scoped context (`false`). The default is `false`.|Optional|60.0|

