---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 068cb79142879c21cc1962b0c352744d64f9b3d19f3a060a39d97f75b9219416
title: RuleTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-ruleterritory2association.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ruleterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a62fba1a5435e9a85f8d4030e7e113905c4b1423e6c2e8e7f702a977009b854
products:
  - Salesforce Platform
---
# RuleTerritory2Association

Represents a record-assignment rule and its association to an object, such as Account. Available if Sales Territories has been enabled.

## Version

Introduced in API version 30.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Standard users can access this object. If a territory model is in `Active` state, any standard user can view that model, including its territories and assignment rules. For territories in an active model, any standard user can view assigned records and assigned users subject to your Salesforce sharing settings. Users cannot view territory models in other states (such as `Planning` or `Archived`).

## Fields

### IsInherited

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates whether the rule is an *inherited* rule (`true`) or a *local* rule (`false`). Rule inheritance flows from the parent territory where the rule is created to the rule’s descendent territories (if any) in the territory model hierarchy. A local rule is created within a single territory and affects that territory only.
- **Default value:** false

### RuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the rule.
- **Relationship name:** Rule
- **Relationship type:** relationship
- **Refers to:** [ObjectTerritory2AssignmentRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectterritory2assignmentrule.html)

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the territory where the rule was created.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

