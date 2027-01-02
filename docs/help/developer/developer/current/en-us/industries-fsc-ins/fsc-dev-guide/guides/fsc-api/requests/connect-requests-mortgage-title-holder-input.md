---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c45b1a2967393c12e4681b89c271c508fcc0efc3a620d8c0b8e434b116285208
title: Title Holder Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-mortgage-title-holder-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-mortgage-title-holder-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b30785c6b15d258e1c9c5958bbe874fa7cb67920336208ab782f4e5f4af2d300
products:
  - Financial Services
---

# Title Holder Input

Represents details of borrowers who are applying to hold title to the property the loan application finances.

## Root XML tag

`<titleHolders>`

## JSON Example


```nolang
{
  "titleHolders": [
    {
      "extendedFields": [],
      "externalId": "e8d51e2a-7d97-4da0-8356-ca86995d3d39",
      "isCurrentTitleHolder": true,
      "name": "T1",
      "titleHolderName": "Times"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`extendedFields`|[Extended Fields Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-extended-fields-input.md)[]|Custom fields related to the title holder.|Optional|48.0|
|`externalId`|String|Identifier assigned to imported title holder data by external data source (if applicable).|Optional|48.0|
|`id`|String|ID of the title holder.|Optional|48.0|
|`isCurrentTitleHolder`|Boolean|Indicates whether person is a current title holder on property to be refinanced.|Optional|48.0|
|`name`|String|Name of the loan application title holder.|Optional|48.0|
|`titleHolderName`|String|Name of the person on the title for the property associated with the loan application.|Optional|48.0|

