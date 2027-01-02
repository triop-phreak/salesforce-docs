---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0341f69649710e055c23afd1b9316a048422e38dba11775717e2154bd6a78d1e
title: Group Census Deep Clone Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/requests/connect-requests-group-census-deep-clone-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-deep-clone-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb6d3d3f65ef472de6f618f7609bd3da95a4665912cfcbbd2488827cd3b0c67a
products:
  - Insurance
---

# Group Census Deep Clone Input

Input representation of the details to clone a group census hierarchy, including optional filters, reference mappings, field overrides, and a custom context definition.

## JSON Example


```nolang
{
  "contextDefId": "Custom_GroupCensus_DeepClone",
  "groupCensusFilters": {
    "memberPlanFilter": {
      "quoteId": "0Q0xx0000004CtoCAE"
    }
  },
  "groupCensusReferenceMappings": {
    "memberPlanReferenceMapping": {
      "contractId": "800xx0000004C92AAE"
    }
  },
  "targetGroupCensusOverrides": {
    "Name": "Acme Enrollment Census",
    "Description": "Enrollment census cloned from the quoting census"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextDefId`|String|API name of the custom context definition that overrides the standard group census deep-clone context definition. Use this property when you need unique fields or specialized mappings that the standard context definition doesn't include.|Optional|68.0|
|`groupCensusFilters`|[Group Census Filters Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-filters-input.md)|Filters that limit which records in the source census hierarchy are cloned. For example, clone only the group census member plans that belong to a specified quote.|Optional|68.0|
|`groupCensusReferenceMappings`|[Group Census Reference Mappings Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-group-census-reference-mappings-input.md)|Reference mappings to apply on the cloned records. Use these mappings to associate source references with target references, such as mapping quote line items to contract group plans.|Optional|68.0|
|`targetGroupCensusOverrides`|Object|Map of field API names and values to apply to the cloned group census. Use this map to set new values on the target census, such as the census name or description.|Optional|68.0|

