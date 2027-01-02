---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42eb226148e6d3642e3740ca5a741253a92e6507fd2f413889878caecc127a47
title: AccountUserTerritory2View
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountuserterritory2view.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountuserterritory2view.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 398c572d34cecccdd3deb14a3930810ef55ddca0f7868f0e0392f6a6d0f7970c
products:
  - Salesforce Platform
---

# AccountUserTerritory2View

Represents the view of the Users in Assigned Territories related list in Lightning Experience for Sales Territories.

## Version

Introduced in API version 42.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Standard and partner users can access this object.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for the account associated with the Users in Assigned Territories related list.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### RoleInTerritory2

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The role of each user in the Users in Assigned Territories related list.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for each territory in the Users in Assigned Territories related list.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Unique identifier for each user in the Users in Assigned Territories related list.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to show the users who are assigned to the territories assigned to an account.

A filter criterion with one `AccountId` is required when you execute a SOQL query on this object.

