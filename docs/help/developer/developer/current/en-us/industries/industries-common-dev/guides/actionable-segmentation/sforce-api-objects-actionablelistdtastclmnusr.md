---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 639ff02b02840adc8a7677206e07f4b4b2385a24d0b1fe89d57ec47c91a175a4
title: ActionableListDtastClmnUsr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-segmentation/sforce-api-objects-actionablelistdtastclmnusr.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-actionablelistdtastclmnusr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 073604e76d315930c65598f082b7369e248bc5077cb6d6a1d89447b581b48c7e
products:
  - Industry Solutions
---

# ActionableListDtastClmnUsr

Represents the user preference for an actionable list dataset column. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListDatasetColumnId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actionable list dataset column associated with the user preference.

  This field is a relationship field.

- **Relationship Name**: ActionableListDatasetColumn
- **Relationship Type**: Lookup
- **Refers To**: ActionableListDatasetColumn

### ColumnDisplayOrder

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The order in which the actionable list dataset columns are displayed.

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO code for any currency allowed by the organization. Available only for organizations with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `INR`—Indian Rupee
  - `USD`—U.S. Dollar

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto-assigned number that identifies the actionable list dataset column user record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner ID of the actionable list dataset column user record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ShouldDisplayColumn

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the dataset column appears in the actionable list (`true`) or not (`false`).
- **Default value**: `false`

### UserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The actionable list user associated with the actionable list dataset column.

  This field is a relationship field.

- **Relationship Name**: User
- **Relationship Type**: Lookup
- **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ActionableListDtastClmnUsrChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ActionableListDtastClmnUsrFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ActionableListDtastClmnUsrHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ActionableListDtastClmnUsrOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ActionableListDtastClmnUsrShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
