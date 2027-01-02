---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a3cec541fe3c58644558f6240072fc2bbcc34b37ea5307ae30518c25f5c8d4c
title: FulfmtRoutgCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-fulfmtroutgcriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6726264a7893cebfe06bf148e31955f929b74a181c4a11d86945fa1e7dc7ac29
products:
  - Salesforce Platform
---
# FulfmtRoutgCriteria

Stores individual fulfillment criteria with their metadata, actions, and activation status within a fulfillment criteria group version.

## Version

Introduced in API version 66.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `create()`, `update()`

## Special Access Rules
- The Salesforce org must have:

- Order Management enabled
- Delivery Estimation enabled
- Delivery Routing Engine enabled
- User must have UseFulfillmentRoutingAPIs user permission. This permission is included in the Order Management Operations Manager permission set.

## Fields

### CanOverrideSplits

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 67.0
- **Description:** Indicates whether the routing criteria can override the max splits allowed restriction (`true`) or not (`false`). Default value is `false`.
- **Default value:** false

### ConditionExpression

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A logical expression that combines rule conditions by using identifiers. Defines the logical relationship between conditions.

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** An optional description of the rule.

### EndDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** An optional end date for the rule. NULL means no end date restriction.

### FulfmtRoutgCriteriaGrpVerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** A foreign key reference to the rule group version that this rule belongs to. Links the rule to its parent group version.

This field is a relationship field.
- **Relationship name:** FulfmtRoutgCriteriaGrpVer
- **Relationship type:** masterdetail
- **Refers to:** [FulfmtRoutgCriteriaGrpVer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriagrpver.html)

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the rule is active and included in DRL generation and execution (`true`) or not (`false`). Inactive rules are excluded from rule processing.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the criteria. Must be unique within the organization.

### ScoringType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0
- **Description:** Determines how scores are calculated for custom weighted rules. Null for template weighted rules.
- **Possible values:**
  - **InverseLinearRangeBased** — InverseLinearRangeBased
  - **LinearRangeBased** — LinearRangeBased
  - **Static** — Static

### ScoringTypeMetadata

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 67.0
- **Description:** The metadata for scoring configuration stored as JSON for custom weighted rules. Null for template weighted rules.

### StartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** An optional start date for the rule. NULL means no start date restriction.

### TemplateName

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Determines the template name for the rule.
- **Possible values:**
  - **InventoryMatchFilter** — InventoryMatchFilter — Inventory Availability
  - **MarkdownAvoidanceRule** — MarkdownAvoidanceRule — Markdown Inventory
  - **OverstockScoreRule** — OverstockScoreRule — Overstocked Inventory
  - **ProximityScoreRule** — ProximityScoreRule — Nearest Location

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Determines how the rule operates and what actions it can perform.
- **Possible values:**
  - **Filter** — Filter
  - **Weight** — Weight

### Weight

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The numeric value that determines the relative importance of this rule in scoring calculations. NULL for filter rules.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulfmtRoutgCriteriaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FulfmtRoutgCriteriaFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

