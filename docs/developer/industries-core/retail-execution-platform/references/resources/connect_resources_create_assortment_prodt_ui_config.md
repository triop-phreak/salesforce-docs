---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f36e676ebdcf4a5b516934fa89be294e62a076d3fb79ac4382f184635573a352
title: Create Assortment Product UI Config
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/resources/connect_resources_create_assortment_prodt_ui_config.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_resources_create_assortment_prodt_ui_config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0a49c73140c3952003c0854f40bd849eecc7609a303fa3aaa2b064dff8e19f2
products:
  - Consumer Goods
---
# Create Assortment Product UI Config

Creates an Assortment Product UI Configuration record.

| Property | Value |
| --- | --- |
| Resource | `/connect/industries/retail/assortment-product-ui-config` |
| Available version | 68.0 |
| Requires Chatter | No |
| HTTP method | `POST` |

## Request Body

### Assortment Product UI Config Input

Input representation to create or update an Assortment Product UI Configuration record.

#### JSON Example

```json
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

#### Properties

| Name | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| `masterLabel` | String | The master label of the configuration. | Optional | 68.0 |
| `developerName` | String | The developer name (unique API name). | Optional | 68.0 |
| `fieldApiName` | String | The field API name. | Optional | 68.0 |
| `fieldLabel` | String | The field display label. | Optional | 68.0 |
| `objectName` | String | The object API name. Valid values are `Product2`, `Assortment`, `AssortmentProduct`, `AssortmentProductRetailListingModule`, `ProductIOU`, and `ProductCategory`. | Optional | 68.0 |
| `assortmentType` | String | The assortment type. Valid values are `AuthorizationList`, `CustomerSellingAssortment`, `OrderSpecification`, `VisitSpecification`, `PlanningAssortment`, and `LocationAuthorizationList`. | Optional | 68.0 |
| `internalOrgUnitName` | String | Internal organization unit name. | Optional | 68.0 |
| `displayOrder` | Integer | Display order (1-based). | Optional | 68.0 |
| `isVisible` | Boolean | Whether the field is visible. | Optional | 68.0 |
| `isEditable` | Boolean | Whether the field is editable. | Optional | 68.0 |
| `isSearchable` | Boolean | Whether the field is searchable. | Optional | 68.0 |
| `isSortable` | Boolean | Whether the field is sortable. | Optional | 68.0 |
| `fieldWidth` | Number | The column width in pixels. | Optional | 68.0 |
| `typeAttributes` | String | JSON string. | Optional | 68.0 |

## Response Body

### Assortment Product UI Config

Represents an Assortment Product UI Configuration record.

#### Properties

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| `recordId` | String | The record ID. | 68.0 |
| `masterLabel` | String | The master label of the configuration. | 68.0 |
| `developerName` | String | The developer name (unique API name). | 68.0 |
| `fieldApiName` | String | The field API name. | 68.0 |
| `fieldLabel` | String | The field display label. | 68.0 |
| `objectName` | String | The object API name. Valid values are `Product2`, `Assortment`, `AssortmentProduct`, `AssortmentProductRetailListingModule`, `ProductIOU`, and `ProductCategory`. | 68.0 |
| `assortmentType` | String | The assortment type. Valid values are `AuthorizationList`, `CustomerSellingAssortment`, `OrderSpecification`, `VisitSpecification`, `PlanningAssortment`, and `LocationAuthorizationList`. | 68.0 |
| `internalOrgUnitName` | String | Internal organization unit name. | 68.0 |
| `displayOrder` | Integer | Display order (1-based). | 68.0 |
| `isVisible` | Boolean | Whether the field is visible. | 68.0 |
| `isEditable` | Boolean | Whether the field is editable. | 68.0 |
| `isSearchable` | Boolean | Whether the field is searchable. | 68.0 |
| `isSortable` | Boolean | Whether the field is sortable. | 68.0 |
| `fieldWidth` | Number | The column width in pixels. | 68.0 |
| `typeAttributes` | String | JSON string of type-specific attributes. | 68.0 |
