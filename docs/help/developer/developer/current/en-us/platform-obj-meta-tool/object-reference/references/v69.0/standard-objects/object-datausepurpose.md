---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a90541b55f48fc13d6d031c25959ded541a7f9648b6cfd55825f9d177f41868e
title: DataUsePurpose
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datausepurpose.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datausepurpose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1006a31456742a56d08894c5f0ccf68f08d73bdbf53d2ea26d33765a8d14ae61
products:
  - Salesforce Platform
---

# DataUsePurpose

Represents the reason for contacting a prospect or customer, such as for billing, marketing, or surveys

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.

## Fields

### CanDataSubjectOptOut

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. Indicates whether the customer can decline contact for the described purpose.
- **Default value:** false

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates the purpose for contacting a customer.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 52.0
- **Default value:** false

### IsReadOnly

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 52.0
- **Default value:** false

### LegalBasisId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Identifies the legal basis record associated with the data use purpose.

This is a relationship field.
- **Relationship name:** LegalBasis
- **Relationship type:** relationship
- **Refers to:** [DataUseLegalBasis](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datauselegalbasis.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Identifies the reason for contacting a customer. For example, billing or marketing.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DataUsePurposeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [DataUsePurposeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DataUsePurposeOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DataUsePurposeShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

