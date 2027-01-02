---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8eff6990e4ca6991e2ad585d92034deadaa157dc049e6d43006d90c1b3ccbbb
title: UserCustomBadge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-usercustombadge.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usercustombadge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4db8160e3c0ec98677a4048f82a795ab056b446d1b47e173f48b716a87632bdf
products:
  - Salesforce Platform
---
# UserCustomBadge

Represents a custom badge for a user.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### BadgeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of badge.
- **Possible values:**
  - **Customer** — Customer
  - **Partner** — Partner
  - **Employee** — Employee

### CustomText

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Custom text for the badge.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Experience Cloud site or org that the badge is in.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html), [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

