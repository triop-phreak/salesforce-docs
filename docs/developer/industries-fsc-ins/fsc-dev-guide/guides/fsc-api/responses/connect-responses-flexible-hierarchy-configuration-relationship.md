---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cf3f7a8f7db18fa4eb08d17820cae4da4a7dcdaad7b9b127b00ac28c67dd500
title: Flexible Hierarchy Configuration Relationship Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-configuration-relationship.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-configuration-relationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4dc4e58dd31c8f5254b7ed96b6e01eae1028db2e3b1f3cb557d0b0707075c48
products:
  - Financial Services
---

# Flexible Hierarchy Configuration Relationship Details

Allowed parent-child relationship between entities in a flexible hierarchy configuration.

## JSON Example


```nolang
{
  "parentNodeEntityApiName": "Account",
  "childNodeEntityApiName": "Contact",
  "junctionObjectProperties": {
    "junctionEntityApiName": "AccountContactRelation",
    "parentFieldApiName": "AccountId",
    "childFieldApiName": "ContactId",
    "titleFieldApiName": "Roles"
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`childNodeEntityApiName`|String|API name of the object the child node represents.|Big, 66.0|66.0|
|`junctionObjectProperties`|Map|Map that contains the properties of a junction object. This includes the API name of the junction object and the API names of the parent and child lookup fields on that junction object.|Big, 66.0|66.0|
|`parentNodeEntityApiName`|String|API name of the object the parent node represents.|Big, 66.0|66.0|

