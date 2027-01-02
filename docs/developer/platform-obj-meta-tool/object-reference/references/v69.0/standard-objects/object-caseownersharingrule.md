---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7449c707ab327e4515664f3261f628215e28edfa7cd22569066a59a219019190
title: CaseOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-caseownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-caseownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad9096a4507372f054fdd8aacab91536efad8eb97a0da9b5ed2ef79695bd3251
products:
  - Salesforce Platform
---

# CaseOwnerSharingRule

Represents the rules for sharing a case with users other than the owner.

## Version

Introduced in API version 3.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can’t access this object.

## Fields

### CaseAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A value that represents the type of sharing being allowed.
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** A description of the sharing rule. Maximum size is 1000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 24.0
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Corresponds to **Rule Name** in the user interface.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the source group. Cases owned by users in the source group trigger the rule to give access.
- **Relationship name:** GroupId
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Label of the sharing rule as it appears in the user interface. Limited to 80 characters. Corresponds to **Label** on the user interface.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID representing the target user or group. Target users or groups are given access.
- **Relationship name:** UserOrGroupId
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

## Usage

Use this object to manage the sharing rules for cases. General sharing and territory management-related sharing use this object.

