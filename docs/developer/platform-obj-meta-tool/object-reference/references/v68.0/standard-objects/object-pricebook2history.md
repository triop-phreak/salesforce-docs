---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee72963965397ad9c450f1a029ed4c8c3b8e0db3f239331a4e6c6368664907d2
title: Pricebook2History
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-pricebook2history.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93553e5ec824300b35c5eba29ce5f8b05debfee975e002377e3b043be25ca7db
products:
  - Salesforce Platform
---
# Pricebook2History

Represents historical information about changes that have been made to the standard fields of the associated Pricebook2, or to any custom fields with history tracking enabled.

## Version

Introduced in API version 28.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `delete()`

You can also enable `delete()` in API version 42.0 and later. See [Enable delete of Field History and Field History Archive](https://help.salesforce.com/articleView?id=000321814&type=1&mode=1).

## Special Access Rules
- This object is always read-only.

## Fields

### Pricebook2Id

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the Pricebook2 associated with this record.

This is a relationship field.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### DataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Data type of the field that was changed.

### Field

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Name of the price book field that was modified, or a special value to indicate some other modification to the price book.

### IsDeleted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the object has been moved to the Recycle Bin (`true`) or not (`false`). This is a standard system field. Label is **Deleted**.

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** New value of the modified price book field. Maximum of 255 characters.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** Previous value of the modified price book field. Maximum of 255 characters.

## Usage

Price book history entries are indirectly created each time a price book is modified.

Two rows are added to this record when foreign key fields change. One row contains the foreign key object names that display in the online application. For example, `Jane Doe` is recorded as the name of a Contact. The other row contains the actual foreign key ID that is only returned to and visible from the API.

This object respects field level security on the parent object.

