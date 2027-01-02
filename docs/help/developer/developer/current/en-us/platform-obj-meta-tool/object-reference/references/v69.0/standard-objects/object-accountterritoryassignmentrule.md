---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c978bf7f0d7ebee3fb28ab59f5627731915cb15316183c2fa9079511902ffadb
title: AccountTerritoryAssignmentRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountterritoryassignmentrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountterritoryassignmentrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27167f492fb17c077a53a48603469eac46537d8d5aa4c5c938d45501373d2217
products:
  - Salesforce Platform
---

# AccountTerritoryAssignmentRule

An account assignment rule that assigns accounts to territories based on account fields. Available if Sales Territories has been enabled.

## Version

Introduced in API version 7.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Users with the View Setup and Configuration permission can access this object. Users with the Manage Territories permission can edit this object.

## Fields

### BooleanFilter

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Advanced filter conditions that were specified for the rule in the online application. For example, “(1 AND 2) OR 3.”

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the rule is active (`true`) or inactive (`false`). Via the API, active rules run automatically when new accounts are created and existing accounts are edited. The exception is when the `IsExcludedFromRealign` field on an account is `true`, which prevents account assignment rules from evaluating that account.
- **Default value:** false

### IsInherited

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the rule is an inherited rule (`true`) or a local rule (`false`). An inherited rule also acts upon territories below it in the territory hierarchy. A local rule is created at the immediate territory and only impacts the immediate territory.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** A name for the rule. Limit is 80 characters.

### TerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the territory where accounts that satisfy this rule are assigned.
- **Relationship name:** Territory
- **Relationship type:** relationship
- **Refers to:** [Territory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory.html)

## Usage

A territory will not have any accounts (with the exception of manually assigned accounts) unless at least one account assignment rule is active for the territory.

