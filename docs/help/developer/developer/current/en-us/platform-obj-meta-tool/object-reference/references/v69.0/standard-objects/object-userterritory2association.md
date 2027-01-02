---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f8209411174bb0fae18090b081adce713c2a059d73e231ad8ed51092d7d3659
title: UserTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userterritory2association.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74e9ec53b92d1d4d9a9b05193c81162d60e16648cb5e625f7087b3be554905fd
products:
  - Salesforce Platform
---
# UserTerritory2Association

Represents an association (by assignment) between a territory and a user record.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Standard and partner users can access this object. If a territory model is in `Active` state, any standard or partner user can view that model, including its territories and assignment rules. For territories in an active model, any standard or partner user can view assigned records and assigned users based on your Salesforce sharing settings. Users cannot view territory models in other states (such as `Planning` or `Archived`).

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the user is active (`true`) or inactive (`false`) in the given territory.
- **Default value:** false

### RoleInTerritory2

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 32.0
- **Description:** The role of the user in a territory. Possible values are: Owner, Administrator, Sales Rep. Label is `Role in Territory`.

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the territory that the user is assigned to.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user who is assigned to the territory.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

