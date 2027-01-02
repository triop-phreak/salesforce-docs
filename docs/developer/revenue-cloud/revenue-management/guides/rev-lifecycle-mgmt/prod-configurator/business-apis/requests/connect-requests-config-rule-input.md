---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea1975f82310c82abea15f9d9387e01c1c997498d377078e393b1cbda5369954
title: Configuration Rule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-config-rule-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-config-rule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bc22b1b59a8f87bbc8c1d7fc6a3c9921192004756e679d60600e950a90c012c
products:
  - Revenue Cloud
---

# Configuration Rule Input

Input representation of the details of a configuration rule.

## JSON Example


```nolang
{
  "transactionContextId": "008d27d7-e004-4906-a949-ee7d7c323c77",
  "transactionId": "0Q0DU0000005tJh0AI",
  "ruleOptions": {
    "isUpdateContextRequired": false
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`ruleOptions`|[Config Rule Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-config-rule-options-input.md)[]|Details of the options to run specific steps in rules.|Optional|67.0|
|`transactionContextId`|String|ID of the sales transaction context instance.|Required if the `transactionId` property isn’t specified.|67.0|
|`transactionId`|String|ID of the quote or order.|Required if the `transactionContextId` property isn’t specified.|67.0|

-   **[Configuration Rule Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-config-rule-options-input.md)**  


    Input representation of the details of the configuration rule options.


