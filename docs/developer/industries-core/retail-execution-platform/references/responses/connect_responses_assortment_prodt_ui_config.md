---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 868ca16ebdc5c905902eb717a91c579ee78226a714338934df5a07f33f709aaf
title: Assortment Product UI Config
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_assortment_prodt_ui_config.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assortment_prodt_ui_config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cd15b98ab59efb6c84353715a295171af384fa50082c2e03a9f043bc71eab31
products:
  - Consumer Goods
---
# Assortment Product UI Config

Represents an Assortment Product UI Configuration record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`recordId`|String|The record ID.|68.0|
|`masterLabel`|String|The master label of the configuration.|68.0|
|`developerName`|String|The developer name (unique API name).|68.0|
|`fieldApiName`|String|The field API name.|68.0|
|`fieldLabel`|String|The field display label.|68.0|
|`objectName`|String|The object API name. Valid values are Product2, Assortment, AssortmentProduct, AssortmentProductRetailListingModule, ProductIOU, and ProductCategory.|68.0|
|`assortmentType`|String|The assortment type. Valid values are AuthorizationList, CustomerSellingAssortment, OrderSpecification, VisitSpecification, PlanningAssortment, and LocationAuthorizationList.|68.0|
|`internalOrgUnitName`|String|Internal organization unit name.|68.0|
|`displayOrder`|Integer|Display order (1-based).|68.0|
|`isVisible`|Boolean|Whether the field is visible.|68.0|
|`isEditable`|Boolean|Whether the field is editable.|68.0|
|`isSearchable`|Boolean|Whether the field is searchable.|68.0|
|`isSortable`|Boolean|Whether the field is sortable.|68.0|
|`fieldWidth`|Number|The column width in pixels.|68.0|
|`typeAttributes`|String|JSON string of type-specific attributes.|68.0|
