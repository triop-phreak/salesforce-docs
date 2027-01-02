---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 572115936fcbf4b5766eb91ed787f920ba8d4f166f85950c745aa23af0a67fec
title: UserUIPreference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-useruipreference.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useruipreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b395b4e19791f4daeca71c671c591296c97bf5e3169aac65670cbbc7d6bb733
products:
  - Salesforce Platform
---
# UserUIPreference

Represents user preferences for Salesforce components.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AsyncOperationTrackers

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores a JSON object that maps each quote ID to its asynchronous sales transaction request details, which includes a tracker ID and the start date. This field is available with Revenue Cloud in API version 66.0 and later.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The system-generated number for the user preferences. Read-only.

### ObjectScope

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The API name of the object that the preference applies to. For example, the preference applies to the Quote object.

### PreferenceAttribute

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the type of preference.

### SourceScope

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the component, feature, or product that the preference is for. For example, a preference for column widths that's associated with the Transaction Line Table component in Revenue Cloud.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The user associated with the user preferences.

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** masterdetail
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Value

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The JSON for the user's preferences.

