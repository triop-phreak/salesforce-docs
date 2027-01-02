---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 781183336bd4da255b5cf58e26b19f97c2a42113f0f244e1c592622df479de9c
title: Flexible Hierarchy Reference Entity Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-reference-entity.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-reference-entity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bebf3c505c3e8e9a84ddab4ebc5601d1e335d0bd39700e08d2dc8b84ae4522b
products:
  - Financial Services
---

# Flexible Hierarchy Reference Entity Details

Output representation of the reference record of a flexible hierarchy node, or the reference relation record of a flexible hierarchy node relation.

## JSON Example




```nolang
{
  "entityType": "Account",
  "fields": [
    {
      "fieldName": "Name",
      "fieldValue": "EMEA Region"
    },
    {
      "fieldName": "BillingCity",
      "fieldValue": "London"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`entityType`|String|API name of the object of the reference record or reference relation record.|Big, 68.0|68.0|
|`fields`|[Flexible Hierarchy Entity Field Details](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-entity-field.md)[]|Fields of the reference record or reference relation record.|Big, 68.0|68.0|
