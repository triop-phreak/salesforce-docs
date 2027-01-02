---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8627efb22ecef2cbf95100030927c4070215c7b5646aa3f0c41054ca427180a8
title: ApexTrigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apextrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77bdc35a385f108d0dc2599d19085beb8bc5d547be0f5076251abbdd2d12efa3
products:
  - Salesforce Platform
---

# ApexTrigger

Represents an Apex trigger.

## Version

Introduced in API version 8.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ApiVersion

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The API version for this trigger. Every trigger has an API version specified at creation.

### Body

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The Apex trigger definition.

Limit: 1 million characters.

### BodyCrc

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

### IsValid

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the trigger is current with its dependent metadata (`true`) or requires recompilation (`false`). This flag flips to `false` if any dependent metadata, including referenced object names, fields (even superficial edits to descriptions), and calling classes, is modified. Recompilation is attempted the next time that the trigger is invoked. If compilation succeeds, `isValid` resets to `true`. If compilation errors occur, the user is notified, and `isValid` remains `false`.
- **Default value:** false

### LengthWithoutComments

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Length of the trigger without comments

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the trigger.

Limit: 255 characters

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 13.0
- **Description:** The current status of the Apex trigger. The following string values are valid:
- **Possible values:**
  - **Active** — Active — The trigger is active.
  - **Inactive** — Inactive — The trigger is inactive, but not deleted.
  - **Deleted** — Deleted — The trigger is marked for deletion. This is useful for managed packages, because it allows a class to be deleted when a managed package is updated.

  **note:** `Inactive` is not valid for ApexClass. For more information, see the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/) .

### TableEnumOrId

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the object associated with the trigger, such as Account or Contact.

### UsageAfterDelete

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is an `after delete` trigger (`true`) or not (`false`).

### UsageAfterInsert

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is an `after insert` trigger (`true`) or not (`false`).

### UsageAfterUndelete

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is an `after undelete` trigger (`true`) or not (`false`).

### UsageAfterUpdate

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is an `after update` trigger (`true`) or not (`false`).

### UsageBeforeDelete

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is a `before delete` trigger (`true`) or not (`false`).

### UsageBeforeInsert

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is a `before insert` trigger (`true`) or not (`false`).

### UsageBeforeUpdate

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is a `before update` trigger (`true`) or not (`false`).

### UsageIsBulk

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies whether the trigger is defined as a bulk trigger (`true`) or not (`false`).

  **note:** This field is not used for Apex triggers saved using Salesforce API version 10.0 or higher: all triggers starting with that version are automatically considered bulk, and this field will always return `true`.

## Usage

Although Apex classes and triggers have the Create and Update field properties, a runtime exception occurs if you try to create, update, or delete them using the API. Instead, use the Salesforce Extensions for Visual Studio Code or the Ant Migration Tool to create or update Apex classes or triggers. Apex classes and triggers can’t be created, edited, or deleted in a production org. See [Deploying Apex](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_deploying.htm).

