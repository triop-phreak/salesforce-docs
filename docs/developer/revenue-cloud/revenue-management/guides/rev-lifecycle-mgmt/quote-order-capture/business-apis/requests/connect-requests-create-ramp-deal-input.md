---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8a695340127293471bb70fa47ed20b0116ab9cc4bd672509409dfa04e5c061c
title: Create Ramp Deal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-create-ramp-deal-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-create-ramp-deal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8294facd43421f2f434a79290a95da7e03d08b2a8983af8ea851ee3b7a32a7ea
products:
  - Revenue Cloud
---

# Create Ramp Deal Input

Input representation of the request to create a ramp deal.

## JSON Example


```nolang
{
  "transactionId": "0Q0xx0000004C92CAE",
  "transactionLineId": "0QLxx0000004C9VGAU",
  "subscriptionTerm": 14,
  "subscriptionTermUnit": "MONTHS",
  "trialTerm": 45,
  "trialTermUnit": "DAYS",
  "segmentType": "YEARLY",
  "executionSettings": {
       "executePricing": true,
       "executeConfigRules": false
   }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`execution​Settings`|[Execution Settings Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-execution-settings-input.md)[]|Settings to run the pricing or configuration rules.|Optional|62.0|
|`segment​Type`|String|Type of segment that the user wants to create. Valid values are `FREE_TRIAL`, `CUSTOM`, or `YEARLY`.|Required|62.0|
|`subscription​Term`|Integer|Subscription length of the term-defined product.|Required|62.0|
|`subscription​TermUnit`|String|Unit of time for the subscription length. Valid value is `MONTHS`.|Required|62.0|
|`transaction​Id`|String|ID of the sales transaction that’s configured, such as quote or order.|Required|62.0|
|`transaction​LineId`|String|Quote line item ID or order item ID that the price ramp is created for.|Required|62.0|
|`trialTerm`|Integer|Length of the trial period, if any.|Optional|62.0|
|`trialTerm​Unit`|String|Unit of time for the trial period. Valid value is `DAYS`.|Optional. Required if `trialTerm` property is specified.|62.0|

