---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27dabbe6a5931759d5729d191d5b815466fc112771f26da8278f858363ab05e8
title: Plan Benefit Attribute Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/requests/connect-requests-plan-benefit-attribute-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-plan-benefit-attribute-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cd62736331ea6fa1232c54af7e1d73b903ca932d41901de00cd5fff177a0fc4
products:
  - Insurance
---

# Plan Benefit Attribute Input

Represents details of the plan benefits attributes for an Insurance Policy Coverage.

## JSON Example


```nolang
{
  "attributes": [
    {
      "attributeDefinitionId": "0tjSG0000001embxxA",
      "name": "Copay",
      "value": 400
    },
    {
      "attributeDefinitionId": "0tjSG00000020yPxxQ",
      "name": "Deductible waiver",
      "value": "Deductible waived"
    }
  ]
}

```

## Properties

|Name|Type|Description| |Required or Optional|Available Version|
|----|----|-----------|--|--------------------|-----------------|
|`attributeDefinitionId`|String|ID of the Attribute Definition.| |Required|63.0|
|`name`|String|Name of the attribute.| |Optional|63.0|
|`value`|String|Value of the attribute.| |Required|63.0|

