---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd2b1e8ddf9d67c67b34fd191171c8082d458b0a9b0abb3ef8e6cd844571c475
title: Convert Negative Invoice Lines Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-convert-negative-invoice-lines-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-convert-negative-invoice-lines-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8fbee33ffeaa08e31f3533a8a9f3a3714394a7380603910d9fcc65b7510516c
products:
  - Revenue Cloud
---

# Convert Negative Invoice Lines Input

Input representation of the details of the request to convert a list of negative invoice lines into a credit.

## JSON Example


```nolang
  {
  "invoiceLines": ["5TVxx0000004C92GAE", "5TVxx0000004C93GAE"],
  "description": "Convert negative invoice lines into credit",
  "effectiveDate":"2022-05-18"
  }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`description`|String|Description stamped on the credit memo that’s created after the negative invoice line conversion.|Optional|62.0|
|`effectiveDate`|String|Date stamped on the credit memo that’s created after the negative invoice line conversion.|Required|62.0|
|`invoiceLines`|String[]|Complete list of the negative invoice lines along with the associated invoice line taxes. The specified negative invoice lines are converted into a posted credit memo.|Optional|62.0|

