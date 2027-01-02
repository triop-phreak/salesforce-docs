---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70f20728516324094d724cedd336b96b24fc120968c660d9b38bc2004ade8675
title: Credit Memo Line Unapply Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-credit-memo-line-unapply-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-credit-memo-line-unapply-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf162a63c905ce064858cf88b0a485d35769f10660dc61eab3585177ecc71395
products:
  - Revenue Cloud
---

# Credit Memo Line Unapply Input

Input representation of the details of the request to unapply a credit memo line from an invoice line.

## JSON Example


```nolang
{
 "description": "Unapply a credit memo line from invoice line 1",
 "effectiveDate": "2024-07-01"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Explanation or reason for unapplying the credit memo line.|Optional|62.0|
|`effectiveDate`|String|Effective date for the credit memo line.|Optional|62.0|

