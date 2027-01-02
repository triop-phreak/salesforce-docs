---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bb0c389a98f0775beec43da58d7ea4949003cd9a76d93ef8a0bc4a0ccc6d20e
title: OrderOwnerSharingRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderownersharingrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderownersharingrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8e22f5e573a91f0a95e4e3314e0b2a23c51e322fa624e445e434d4ba4bb0d87
products:
  - Salesforce Platform
---

# OrderOwnerSharingRule

Represents a rule which determines order sharing access for the order’s owners.

## Version

Introduced in API version 33.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### CreatedById

- **Type:** reference
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** ID of the creator of the order owner sharing rule.

### CreatedDate

- **Type:** dateTime
- **Properties:** Defaulted on create, Filter, Sort
- **Description:** Date when the order owner sharing rule was created.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** Description of the order owner sharing rule. Maximum length is 1,000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Name of the developer of the order owner sharing rule.

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the group whose orders are shared.
- **Relationship name:** GroupId
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Id

- **Type:** ID
- **Properties:** Defaulted on create, Filter, Group, idLookup, Sort
- **Description:** ID of the order owner sharing rule.

### LastModifiedById

- **Type:** reference
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** ID of the user who last modified the order owner sharing rule.

### LastModifiedDate

- **Type:** dateTime
- **Properties:** Defaulted on create, Filter, Sort
- **Description:** Date when the order owner sharing rule was last modified.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Name of the order owner sharing rule. Maximum length is 80 characters.

### OrderAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Access level for the order owner sharing rule.
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write

### SystemModstamp

- **Type:** dateTime
- **Properties:** Defaulted on create, Filter, Sort
- **Description:** System modification time for the order owner sharing rule.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user or group with whom order access is shared.
- **Relationship name:** UserOrGroupId
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

## Usage

Use this object to manage the sharing rules for orders. For example, the following code creates an order owner sharing rule between two public groups, which can also contain portal users.

```
OrderOwnerSharingRule rule = new OrderOwnerSharingRule();
rule.setName("RuleName"); // Set the sharing rule name
rule.setDeveloperName("RuleDeveloperName"); // Set the sharing rule developer name
rule.setGroupId("00Gx00000000000"); // Set the group of users to share records from 
rule.setUserOrGroupId("00Gx00000000001"); // Set the group of users to share records to
rule.setOrderAccessLevel("Edit");
connection.create(rule);
```

