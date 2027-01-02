---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 883cf6faf5ee38f5f73e9f34665b2c8fa7d7ef5032292b02f7e927a8cc88a4b6
title: CustomFieldDisplayValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-customfielddisplayvalue.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-customfielddisplayvalue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29b64518b9b98b60800ae66865ccac353716d356a215d5bff6815d021ed0dd57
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

