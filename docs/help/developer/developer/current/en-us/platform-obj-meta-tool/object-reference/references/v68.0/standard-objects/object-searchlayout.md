---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6adcdf809a8f171fedcfd38615044092555c8c6a6b377d3b667567997b9bdc5
title: SearchLayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-searchlayout.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-searchlayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df7de53ec6d1b6f740f3fb9548353ccb6e7252beb11125f7d58f46acf264ae5c
products:
  - Salesforce Platform
---
# SearchLayout

Represents a search layout defined for an object.

## Version

Introduced in API version 35.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- Users with the View Setup and Configuration permission can access this object.

## Fields

### ButtonsDisplayed

- **Type:** complexvalue
- **Properties:** Nillable
- **Description:** The list of buttons available in list views for an object.

This field is equivalent to the `listViewButtons` field on [SearchLayouts](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_searchlayouts.htm) in Metadata API.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. `DurableId` in queries allows you to find the right record without having to retrieve the entire record.

### EntityDefinitionId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the record in `EntityDefinition`. Use in subqueries.

This field is a relationship field.

### FieldsDisplayed

- **Type:** complexvalue
- **Properties:** Nillable
- **Description:** The list of fields displayed in a search result for the object. The name field is required. It’s always displayed as the first column header, so it isn’t included in this list; all additional fields are included. The field name relative to the object name, for example MyCustomField__c, is specified for each custom field.

This field is equivalent to `searchResultsAdditionalFields` on [SearchLayouts](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_searchlayouts.htm) in Metadata API.

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for this search layout.

### LayoutType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of search layout.

### ListLayout

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** Unique identifier for the field. Identifies the list layout a search layout is related to.

### Profile

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** Unique identifier for the field. Identifies the profile to which a search layout applies.

### ProfileName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The name of the profile to which a search layout applies.

## Usage

Use the SearchLayout object to control the fields displayed and actions available to a user profile. The search layout applies to global and lookup searches.

