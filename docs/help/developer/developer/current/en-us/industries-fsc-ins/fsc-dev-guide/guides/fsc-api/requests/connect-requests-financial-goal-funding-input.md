---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 392f28fa2374720a54d1e2238008f2819faa6b0be08c156b7c57219718c797b2
title: Financial Goal Funding Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-financial-goal-funding-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-financial-goal-funding-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddef46596db36befba8db4e25385d2a83f8cd0e64b643a550ab34291a04931c6
products:
  - Financial Services
---

# Financial Goal Funding Input

Input for Financial Accounts that fund the Financial Goal.

## JSON Example


```nolang
{
  "financialGoalFundings": [
    {
      "amount": 1000,
      "currencyIsoCode": "USD",
      "customFields": {
        "FSC9__FinancialAccount__c": "a0HSG0000000AfJ2AU"
      }
    },
    {
      "amount": 2000,
      "currencyIsoCode": "USD",
      "customFields": {
        "FSC9__FinancialAccount__c": "a0HSG0000000AfJ2AV"
      }
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`amount`|Double|Amount funded by the funding source.|Required|60.0|
|`currencyIsoCode`|String|Currency ISO code for the currency fields.|Optional|60.0|
|`customFields`|Map\<String, Object>|Financial Goal funding custom fields.|Optional|60.0|

