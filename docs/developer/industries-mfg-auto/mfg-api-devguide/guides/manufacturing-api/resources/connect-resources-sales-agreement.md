---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3fb1a6e8f5cf871586a0f57e6a5b91c2ddce3444fc653557010cc3b4ccc61c4
title: Sales Agreement (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-sales-agreement.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-sales-agreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f902fc585151429ab66ebb5507039326f22e027803062b25583da7a43bfd2ce
products:
  - Manufacturing
---

# Sales Agreement (POST)

Create a sales agreement from an external source, including quote, opportunity, or custom object.

## Resource


```nolang
/services/data/vXX.X/connect/manufacturing/sales-agreements
```

## Available Version

51.0

## Requires Chatter

No

## HTTP Methods

POST

## Special Access Rules

To use this resource, your Salesforce org must have the Manufacturing Cloud license with the Sales Agreements permission set.

## Prerequisite

Before you use the resource, use the new ConvertToSalesAgreement mapping usage type available in `ObjectHierarchyRelationship` settings to map an input object (quote or opportunity) to an output object (sales agreement) and define field mappings. All the products from the source object child entity will be added to the sales agreement. For example, see the [`ObjectHierarchyRelationship`](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/mfg_objecthierarchyrelationshipsettings_metadata_api.htm) metadata type for the mapping definition from Opportunity to SalesAgreement (parent level mapping) and OpportunityLineItem to SalesAgreementProduct (child level mapping). To use decimal values, map the quantity values to `InitialPlannedQtyValue`.

**See Also**  


-   [SalesAgreement](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/sforce_api_objects_salesagreement.htm)
-   [SalesAgreementProduct](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/sforce_api_objects_salesagreementproduct.htm)

## Request Body for POST

### JSON Example


```nolang

{
  "sourceObjectId": "0kFT1000000000RMAQ",
  "salesAgreementDefaultValues": {
      "salesAgreement": {
          "StartDate": "2020-01-01",
          "ScheduleFrequency": "Monthly",
          "ScheduleCount": "10"
      },
      "salesAgreementProduct": {
          "PricebookEntry": "01uxx00000091jOAAQ",
          "Name": "test-sap1",
          "InitialPlannedQuantity":"1"
      }
  }
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`salesAgreement​​​DefaultValues`|[Sales Agreement Default​​ Fields Input](https://developer.salesforce.com/docs/industries/mfg-api-devguide/requests/connect-requests-sales-agreement-default-fields-input.md)[]|Default field values for the SalesAgreement and SalesAgreementProduct entities that aren’t defined in the mapping definition.<br/>Note: You can remove a mapping field from the definition by providing the output field value as blank for SalesAgreement or SalesAgreementProduct.|Optional|51.0|
|`sourceObjectId`|String|ID of the source object containing the mapping definition used to create the sales agreement record.|Required|51.0|

## Response Body for POST

[Sales Agreement Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-sales-agreement.md)

