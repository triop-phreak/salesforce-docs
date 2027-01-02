---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ff3614200b974c57706845e7effdea6872405cc8c2375ae38bcd09c7e337bda
title: getPromotionTemplates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/getpromotiontemplates.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/getpromotiontemplates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e8e2d4f2fe2447a57256e5d07c7290012174ca3780c31dcaf03e4835df369af
products:
  - Consumer Goods
---

# getPromotionTemplates

This method returns the list of promotion templates along with additional information. The method will search for promotion templates where the "Display_In_MetadataWizard__c" field is set to true unless the "all" parameter is set to true.

## Input Parameters

Wizards are generated from a metadata JSON structure defining the list of components that will be part of a wizard along with some additional properties to define the available actions and the general layout.

|Name|Description|
|----|-----------|
|all|Boolean. If true, it will display all valid promotion templates. If false or not set, it will return only the templates with the flag "Display_In_MetadataWizard__c" as true.|

## Input Sample


```nolang

{
    "class": "NewPromotionWizardCallable",
    "method": "getPromotionTemplates",
    "cache": true
}
```

## Response Sample


```nolang
[
    {
        "NumberOfTacticKPIs": 0,
        "NumberOfPromotionKPIs": 0,
        "HasTacticTemplates": true,
        "ProductDefinitionLevel": "Tactic",
        "AnchorType": "Customer",
        "Name": "*BanTest_Tacticlevel",
        "Id": "a2a2X000004L7wPQAS"
    },
    {
        "NumberOfTacticKPIs": 0,
        "NumberOfPromotionKPIs": 1,
        "HasTacticTemplates": true,
        "ProductDefinitionLevel": "Tactic",
        "AnchorType": "Customer",
        "Name": "Customer Promotion",
        "Id": "a2a2X000004L7xPQAS"
    }
]
```

## Response Properties

This method will return a list of items with the following properties:

|Name|Description|
|----|-----------|
|AnchorType|Anchor Type for the Promotion. Possible values are "Customer", "CustomerSet" and null|
|HasTacticTemplates|Boolean value. True if the Promotion Template can have tactics because it has related Tactic Templates.|
|Id|SFDC Id of the Promotion template|
|Name|Description value of the promotion template.|
|NumberOfPromotionKPIs|Number of Editable and Editable Calculated Promotion Level KPI's the template has.|
|NumberOfTacticKPIs|Number of Editable and Editable Calculated Tactic Level KPI's the template has.|
|ProductDefinitionLevel|Product definition level for the template. Valid values are "Promotion" and "Tactic"|

