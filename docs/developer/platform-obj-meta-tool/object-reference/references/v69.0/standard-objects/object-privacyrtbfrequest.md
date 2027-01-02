---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d80b608d774360ff9794ecb2b212bb82c798497fc668db6be5c98c8b063bcb32
title: PrivacyRTBFRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-privacyrtbfrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrtbfrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d0fd93c51fac38f12320f7071e4d91a1be6fbb575e0335d1c197a091e816c31
products:
  - Salesforce Platform
---
# PrivacyRTBFRequest

Represents a Right to Be Forgotten Request made in Privacy Center.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available for users with the Privacy Center license and the Manage Privacy Center Policies user permission.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the customer’s Right to Be Forgotten request.

### JobRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The record ID that is processed by the Right to Be Forgotten request.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Right to Be Forgotten request.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the owner of the account associated with this customer.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PolicyNameId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the Right to Be Forgotten policy applied to this request.

This field is a relationship field.
- **Relationship name:** PolicyName
- **Relationship type:** relationship
- **Refers to:** PrivacyPolicyDefinition

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Represents the status of the request.
- **Possible values:**
  - **Cancelled**
  - **Complete**
  - **Error**
  - **Pending**
  - **Scheduled**

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PrivacyRTBFRequestHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PrivacyRTBFRequestOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PrivacyRTBFRequestShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

