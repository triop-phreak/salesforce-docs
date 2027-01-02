---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a720f1894e307bcb89acaa52238a61886efd30487b1eec3b5f7a8d2bcb5cd104
title: ProductMedia
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-productmedia.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productmedia.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d03bf4748297c6ecef76d710aead87702b28594478a004324f0889fd9afedc7
products:
  - Salesforce Platform
---
# ProductMedia

Represents the rich media, including images and attachments, that can be added to products.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access product media.

## Fields

### ElectronicMediaGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Unique ID of the media group.

This field is a relationship field.
- **Relationship name:** ElectronicMediaGroup
- **Relationship type:** relationship
- **Refers to:** [ElectronicMediaGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-electronicmediagroup.html)

### ElectronicMediaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Unique ID of the media record.

This field is a polymorphic relationship field.
- **Relationship name:** ElectronicMedia
- **Relationship type:** polymorphic
- **Refers to:** ExternalMedia, [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html), [ManagedContentInfo](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-managedcontentinfo.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the media.

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the product that the media is associated with.

This field is a relationship field.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The order that product media is displayed in.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductMediaChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 57.0.

- [ProductMediaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProductMediaOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ProductMediaShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

