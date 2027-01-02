---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb1fd2e7f5b5c5898ec34dd1c38f046a50b9fed51a33cc6b7e144179350a6735
title: Assortment Product UI Config Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_assortment_prodt_ui_config_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_assortment_prodt_ui_config_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e010a838b07b4b02b879c3b18995b18d58aa646ee56701befae175428a2c9c3c
products:
  - Consumer Goods
---
# Assortment Product UI Config Input

Input representation to create or update an Assortment Product UI Configuration record.

## JSON Example

```
{
  "masterLabel": "Product Name Column",
  "developerName": "Product_Name_Column",
  "fieldApiName": "Product2.Name",
  "fieldLabel": "Name",
  "objectName": "Product2",
  "assortmentType": "Standard",
  "internalOrgUnitName": "West Region",
  "displayOrder": 1,
  "isVisible": true,
  "isEditable": false,
  "isSearchable": true,
  "isSortable": true,
  "fieldWidth": 150,
  "typeAttributes": "{}"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`masterLabel`|String|The master label of the configuration.|Optional|68.0|
|`developerName`|String|The developer name (unique API name).|Optional|68.0|
|`fieldApiName`|String|The field API name.|Optional|68.0|
|`fieldLabel`|String|The field display label.|Optional|68.0|
|`objectName`|String|The object API name. Valid values are Product2, Assortment, AssortmentProduct, AssortmentProductRetailListingModule, ProductIOU, and ProductCategory.|Optional|68.0|
|`assortmentType`|String|The assortment type. Valid values are AuthorizationList, CustomerSellingAssortment, OrderSpecification, VisitSpecification, PlanningAssortment, and LocationAuthorizationList.|Optional|68.0|
|`internalOrgUnitName`|String|Internal organization unit name.|Optional|68.0|
|`displayOrder`|Integer|Display order (1-based).|Optional|68.0|
|`isVisible`|Boolean|Whether the field is visible.|Optional|68.0|
|`isEditable`|Boolean|Whether the field is editable.|Optional|68.0|
|`isSearchable`|Boolean|Whether the field is searchable.|Optional|68.0|
|`isSortable`|Boolean|Whether the field is sortable.|Optional|68.0|
|`fieldWidth`|Number|The column width in pixels.|Optional|68.0|
|`typeAttributes`|String|JSON string.|Optional|68.0|
