---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ed9eafc0bb43e75a62170f738209ffea05233c152272b3e08c286630fc38b4a
title: CustomFieldDisplayValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-customfielddisplayvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customfielddisplayvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76c492b9392ee0eda734ba5a81a1e92ccb8485b1971038c57a62ee2c0afddcec
products:
  - Salesforce Platform
---
# CustomFieldDisplayValue

Stores variation details for the product attribute item view.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- CustomFieldDisplayValue is available only if the B2B or D2C Commerce license is enabled.

## Fields

### Color

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The color variation in hexadecimal value format, for example `#FF0000`.

### CustomFieldDisplayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the custom field display that this variation is associated with.

This field is a relationship field.
- **Relationship name:** CustomFieldDisplay
- **Relationship type:** relationship
- **Refers to:** CustomFieldDisplay

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the custom field display value.

### PickListApiValue

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The API name of the color variation picklist value, for example, `red_c`.

## Usage

This object only gets populated when display type in the CustomFieldDisplay object is ColorSwatch.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CustomFieldDisplayValueChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [CustomFieldDisplayValueFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CustomFieldDisplayValueHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

