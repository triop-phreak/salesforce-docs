---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8572d921bc366ad2808375b4c0063a7533df65dfe8dcda30be9e9821f4ea2012
title: DataMaskCustomValueLibrary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datamaskcustomvaluelibrary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datamaskcustomvaluelibrary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0371f3424c09b2f6c6d6578a24f4c1ce972787d66c231d6b130c091d338944c9
products:
  - Salesforce Platform
---

# DataMaskCustomValueLibrary

Represents a set of user-inputted values in a custom library in Data Mask.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available with the Sandbox Data Mask managed package.

## Fields

### ContentType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of value used in a field of the custom library.
- **Possible values:**
  - **email** — email
  - **number** — number
  - **phone_number** — phone_number
  - **string** — string
  - **url** — url

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the value in the custom library.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Represents whether the library is active or inactive for use.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the custom library.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Represents how the values were added to the library.
- **Possible values:**
  - **default** — default
  - **user_defined** — user_defined

### Values

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The content of the value field for masking data.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DataMaskCustomValueLibraryOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DataMaskCustomValueLibraryShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

