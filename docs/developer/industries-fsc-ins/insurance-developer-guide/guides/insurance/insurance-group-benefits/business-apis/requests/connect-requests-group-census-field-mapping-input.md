---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdbdd096318decaf10e33a4c3965ae7704626ec41b8da7457b6e7f72a3171f21
title: Group Census Field Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-group-census-field-mapping-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-field-mapping-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2eeda9e10a1739e58497c73eb23afc9d6c087a63b052b5e0cc054bb95858518
products:
  - Insurance
---

# Group Census Field Mapping Input

Input representation of the filters and reference mapping rules used to remap fields on an existing group census in place, without creating new records.

## JSON Example


```nolang
{
  "groupCensusFilters": {
    "memberPlanFilter": {
      "quoteId": "0Q0xx0000004CtoCAE"
    }
  },
  "groupCensusReferenceMappings": {
    "memberPlanReferenceMapping": {
      "contractId": "800xx0000004C92AAE"
    }
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`groupCensusFilters`|[Group Census Filters Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-filters-input.md)|Filters that identify which records of the existing group census are processed. For example, process only the group census member plans that belong to a specified quote.|Optional|68.0|
|`groupCensusReferenceMappings`|[Group Census Reference Mappings Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-reference-mappings-input.md)|Reference mapping rules that update group census records from a quote to a contract or from a contract to a quote. For example, remap quote line item references to contract group plans after a quote is converted to a contract.|Optional|68.0|

