---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d32ad694d1ca1e19b2b50bef0ee4f9d10cee24a86ce26b130b490224ed6437ca
title: AccountTerritoryAssignmentRuleItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-accountterritoryassignmentruleitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountterritoryassignmentruleitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52c87170580c5b097f81b86e90379abf70933c7f2c64dfd62b25d352d135d566
products:
  - Salesforce Platform
---
# AccountTerritoryAssignmentRuleItem

A row of selection criteria for an AccountTerritoryAssignmentRule object. Available if Sales Territories has been enabled.

AccountTerritoryAssignmentRuleItem can be created or deleted if the `BooleanFilter` field on its corresponding AccountTerritoryAssignmentRule object is a null value.

## Version

Introduced in API version 7.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Users with the View Setup and Configuration permission can access this object. Users with the Manage Territories permission can edit this object.

## Fields

### Field

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The standard or custom account field to use as a criteria.

### Operation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The criteria to apply, such as “equals” or “starts with.”

### RuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the associated AccountTerritoryAssignmentRule.
- **Relationship name:** Rule
- **Relationship type:** relationship
- **Refers to:** [AccountTerritoryAssignmentRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountterritoryassignmentrule.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The order in which this row is evaluated compared to other AccountTerritoryAssignmentRuleItem objects for the given AccountTerritoryAssignmentRule.

### Value

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The field value(s) to evaluate, such as `94105` if the Field is `Billing Zip/Postal Code`.

## Usage

- Both standard and custom account fields can be used as criteria for account assignment rules.
- A territory will not have any accounts (with the exception of manually assigned accounts) unless at least one account assignment rule is active for the territory.

