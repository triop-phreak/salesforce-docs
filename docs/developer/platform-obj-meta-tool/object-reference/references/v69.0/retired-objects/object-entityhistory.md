---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c7e31e51712b9281275d3e7b2370934c90cf6ec7ea2292dcf979bf0d9eb9d55
title: EntityHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/retired-objects/object-entityhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-entityhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8ac3135aed4ca346fd34d9c6ffa17d6614934ae61f82ca8a5d999a7795c6672
products:
  - Salesforce Platform
---

# EntityHistory

Represents historical information about an object’s changed field values. This object is only available to users with the “View All Data” permission. This object is unavailable beginning with API version 8.0. Use the object-specific [History](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md) objects instead.

## Supported Calls

`describeSObjects()`, `getUpdated()`, `getDeleted()`, `query()`, `retrieve()`

You can also enable `delete()` in API version 42.0 and later. See [Enable delete of Field History and Field History Archive](https://help.salesforce.com/articleView?id=000321814&type=1&mode=1).

## Fields

### FieldName

- **Type**: picklist
- **Properties**: Filter, Restricted picklist
- **Description**: ID of the standard or custom field.

### IsDeleted

- **Type**: boolean
- **Properties**: Defaulted on create, Filter
- **Description**: Indicates whether the object has been moved to the Recycle Bin (`true`) or not (`false`). Label is **Deleted**.

### NewValue

- **Type**: anyType
- **Properties**: Nillable
- **Description**: New value of the modified field.

### OldValue

- **Type**: anyType
- **Properties**: Nillable
- **Description**: Previous value of the modified field.

### ParentId

- **Type**: reference
- **Properties**: Filter
- **Description**: ID of the object that contains the field.

### ParentSobjectType

- **Type**: picklist
- **Properties**: Filter, Restricted picklist
- **Description**: The kind of object that contains the field.

## Usage

In API version 7.0 and later, this object works with [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.md), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.md), and [Solution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-solution.md) objects:

- This object is always read-only in the online application.
- When a field is modified, this object records both the old and new field values. There are exceptions to this behavior for certain fields such as long text areas and multi-select picklists. These fields appear in this object to indicate that the field was changed, but the old and new values are not recorded.
- Two rows are added to this object when foreign key fields change. One row contains the foreign key object names that display in the online application. For example, “Jane Doe” is recorded as the name of a contact. The other row contains the actual foreign key ID that is only returned to and visible from the API.
- Up to a total of twenty fields (standard or custom) can be tracked for a given object.
- In the online application, you can specify which fields are tracked or not tracked at any time.
- As soon as tracking is turned on for a field, all changes to its value are recorded in the database.
- Turning off tracking for a field stops further changes from being recorded, but the history data is not deleted.
- Be advised that deleting a custom field also permanently deletes the history data for that custom field.
