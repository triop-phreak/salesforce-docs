---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 593ee22839ae5e5bd8d4bca60d4fcd19cd5cae1741a4e33dead1b374fa0c009b
title: Image
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-image.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-image.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c1fa8fc8982f6a6c8d32e34efc62c435dda5349de3c2f287c1bc9ff94aee142
products:
  - Salesforce Platform
---
# Image

Represents the details of an image.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AlternateText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Accessibility text to explain the image in words.

### CapturedAngle

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Angle at which the image was captured.

### ContentDocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Unique identifier of the content document where image is stored.

This is a relationship field.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### ImageClass

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The image category.
- **Possible values:**
  - **FOOD**
  - **LOGOS**
  - **OBJECTS**
  - **SCENES**

### ImageClassObjectType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of image. Used in Einstein Object Detection to identify whether the image is used to detect objects or build a model.
- **Possible values:**
  - **DETECTION** — Actual Image
  - **FEEDBACK**
  - **TRAINING**

### ImageViewType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Orientation of the image.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates if an image is active. The default value is False. An active image can be used for building or updating a model in Einstein Object Detection.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date on which the image was last referenced.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date on which the image was last viewed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Name of the record.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Unique identifier of the record owner.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Title of the image.

### Url

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Public URL of the image file.

