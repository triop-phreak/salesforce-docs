---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f51cf9abb451f606e82008fedca25f741e21bd53759cb42958d415644860f432
title: PersonAccountOwnerPowerUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-personaccountownerpoweruser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personaccountownerpoweruser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10dbe51950f549a1a2e28ee51239bc07c60d2ccda6c5264d6372246af6477067
products:
  - Salesforce Platform
---
# PersonAccountOwnerPowerUser

Represents a user who can own more than 50,000 customer or partner portal accounts. Person account owner power users can own a large number of either customer or partner users. Their role can’t be changed and they must be at the root of the role hierarchy. Person account owner power user objects can't be created if deferred sharing is turned on for your org. Person account owner power user objects can be created while deferred sharing is turned off for an org. Deferred sharing can be turned back on after person account owner power user objects have been created.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Create a PersonAccountOwnerPowerUser object. Enter the user ID of the power user and the type of users that they can own, `Customer Portal` or `Partner`.

  **note:** Only users at the highest level of a hierarchy can be added to the PersonAccountOwnerPowerUser object.

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language that the user’s account is set to. The user is specified using the `UserId` field.

See Salesforce Help for a full list of languages.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label entered when the person account owner power user is created.

### PortalType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of portal user account that the person account owner power user can own.

A possible value is:
- **Possible values:**
  - **CustomerPortal** — CustomerPortal — Customer Portal

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID associated with the person account owner power user.

This field is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

