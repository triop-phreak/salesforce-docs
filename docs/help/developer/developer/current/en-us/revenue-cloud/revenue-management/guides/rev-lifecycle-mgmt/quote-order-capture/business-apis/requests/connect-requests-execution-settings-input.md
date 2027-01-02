---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f102bdd6beaf754665b23f9e9806bd1c2ff516e74d3bd92a2b52b126bb8fd5f7
title: Execution Settings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-execution-settings-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-execution-settings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0c20d37120b249c7963d7aada8516ce8422257bb12473be7c4c1027b61b2695
products:
  - Revenue Cloud
---

# Execution Settings Input

Input representation of the execution settings for a ramp deal.

## JSON Example


```nolang
  "executionSettings": {
       "executePricing": true,
       "executeConfigRules": false
   }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`execute​ConfigRules`|Boolean|Indicates whether to run configuration rules (`true`) or not (`false`). The default value is `true`.|Optional|62.0|
|`execute​Pricing`|Boolean|Indicates whether to run pricing request (`true`) or not (`false`). The default value is `true`.|Optional|62.0|

