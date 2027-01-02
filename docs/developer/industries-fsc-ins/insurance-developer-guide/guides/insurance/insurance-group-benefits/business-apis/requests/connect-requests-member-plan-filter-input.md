---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9cd41fa5f276551cac6caa57c104d0adc9b7f68f114496a62ec84c388334b40
title: Member Plan Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-member-plan-filter-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-filter-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daa844c3ae715e2a34cc56efb59d5dba1012178248a3a90a81c1b84c12e1fce7
products:
  - Insurance
---

# Member Plan Filter Input

Input representation of the filter that identifies which group census member plan records to process.

## JSON Example


```nolang
{
  "quoteId": "0Q0xx0000004CtoCAE"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`quoteId`|String|ID of the quote. The API processes only the member plans whose quote line item belongs to this quote.|Optional|68.0|

