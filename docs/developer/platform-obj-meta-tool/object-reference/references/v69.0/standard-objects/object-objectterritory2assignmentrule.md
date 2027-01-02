---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7da43f75a8b635f2b8c93cf030cf45009014471d554055c4fb6aad9df2d53c1
title: ObjectTerritory2AssignmentRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-objectterritory2assignmentrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectterritory2assignmentrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f6036e86919a949f757dbf3abe55ff111925b5b6b643685c1fce7e8362ebcab
products:
  - Salesforce Platform
---
# ObjectTerritory2AssignmentRule

Represents a territory assignment rule that’s associated with an object, such as Account. ObjectTerritory2AssignmentRuleItem can be created or deleted if the BooleanFilter field on its corresponding ObjectTerritory2AssignmentRule is `null`.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Standard users can access this object. If a territory model is in `Active` state, any standard user can view that model, including its territories, assignment rules, assigned records, and assigned users. Users cannot view territory models in other states (such as `Planning` or `Archived`).

## Fields

### BooleanFilter

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Represents advanced filter conditions that were specified for the rule in the online application. For example, “(1 AND 2) OR 3.”

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. The field label in the user interface is `Unique Name`.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

  **note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the rule is active (true) or inactive (false). Via the API, active rules run automatically when object records are created and edited. The exception is when the value of the IsExcludedFromRealign field on an object record is `true`, which prevents record assignment rules from evaluating that record.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the label in the user interface.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The user interface label for the territory type.

### ObjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The object that the rule is defined for. For API version 31, Account only.

### Territory2ModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the territory model.
- **Relationship name:** Territory2Model
- **Relationship type:** relationship
- **Refers to:** [Territory2Model](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2model.html)

