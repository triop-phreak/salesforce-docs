---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e0cfd6d0b005e77ba8ca0dfd248d04310483e0ec855a60bffd6a83bb9d4501a
title: Group Census Filters Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-group-census-filters-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-filters-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc9a671a60691952fbefd70eb738872d74582fbbffaee296172b5559dc123773
products:
  - Insurance
---

# Group Census Filters Input

Input representation of the per-entity filters that scope which group census member plan records are processed.

## JSON Example


```nolang
{
  "memberPlanFilter": {
    "quoteId": "0Q0xx0000004CtoCAE"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`memberPlanFilter`|[Member Plan Filter Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-member-plan-filter-input.md)|Filter that identifies the group census member plan records to process for a specific group benefits quote or contract.|Optional|68.0|

