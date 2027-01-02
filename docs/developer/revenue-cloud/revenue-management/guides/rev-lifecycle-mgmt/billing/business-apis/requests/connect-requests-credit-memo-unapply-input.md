---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7bbcfb44c2afa04f4a1d6821050137153fade3906a139e61ddb15f7558e7552
title: Credit Memo Unapply Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-unapply-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-unapply-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56df49ffe39fbf5f8f870b110be8225b828bfe01324dd22954669a171ec3ce81
products:
  - Revenue Cloud
---

# Credit Memo Unapply Input

Input representation of the request to unapply a credit memo from an invoice.

## JSON Example


```nolang
    {
      "description": "Unapply credit memo from invoice to revert an error",
      "effectiveDate": "2024-07-01"
    }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Explanation or reason for unapplying the credit memo.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo.|Optional|62.0|

