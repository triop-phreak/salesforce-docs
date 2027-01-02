---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c1e2a6e516e04ed3c710097724078d27ee61d8c9380324465b485de51116cf8
title: Member Plan Reference Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-member-plan-reference-mapping-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-reference-mapping-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cecd25f1d2097bc7a516578da6194f710dc9d6894a85ed4a4d8ddf67f5252da4
products:
  - Insurance
---

# Member Plan Reference Mapping Input

Input representation of the reference mapping applied to group census member plan records, such as mapping a quote line item to a contract group plan or the reverse.

## JSON Example


```nolang
{
  "contractId": "800xx0000004C92AAE",
  "quoteId": "0Q0xx0000004CtoCAE"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contractId`|String|ID of the contract. The API maps each member plan's quote line item reference to the matching contract group plan in this contract.|Optional|68.0|
|`quoteId`|String|ID of the quote. The API maps each member plan's contract group plan reference to the matching quote line item in this quote.|Optional|68.0|

