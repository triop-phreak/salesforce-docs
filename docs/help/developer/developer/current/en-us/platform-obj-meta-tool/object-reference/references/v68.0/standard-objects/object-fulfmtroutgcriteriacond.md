---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da8996401707b5c8205df725d0057af5c04b0bc559e029624004bbfe3b2485a7
title: FulfmtRoutgCriteriaCond
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fulfmtroutgcriteriacond.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriacond.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 361befbfa861851f0e546bef88ee5e3fcdd80c822405d31f3a290917f770e45e
products:
  - Salesforce Platform
---
# FulfmtRoutgCriteriaCond

Stores atomic conditions that make up fulfillment criteria logic, with globally unique identifiers.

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

### FulfmtRoutgCriteriaId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The numeric identifier used in the rule's expression to reference this condition. Must be unique within the rule and used in logical expressions.

This field is a relationship field.
- **Relationship name:** FulfmtRoutgCriteria
- **Relationship type:** masterdetail
- **Refers to:** [FulfmtRoutgCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteria.html)

### Identifier

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** An operator that determines the type of comparison performed on the left and right sides of the condition.

### LeftEntity

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** A field on the left entity that specifies which property of the entity to check for comparison.
- **Possible values:**
  - **Calendar** — Calendar
  - **Config** — Config
  - **FulfillmentRoutingSpec** — FulfillmentRoutingSpec
  - **Location** — Location
  - **LocationProductInventory** — LocationProductInventory
  - **ProductItem** — ProductItem

### LeftField

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The target entity for comparisons when comparing two entity fields. NULL when comparing against a literal value.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the condition.

### Operator

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** An operator that determines the type of comparison performed on the left and right sides of the condition.
- **Possible values:**
  - **After** — After
  - **Before** — Before
  - **Contains** — Contains
  - **Equals** — Equals
  - **Greater_Than** — Greater_Than — Greater Than
  - **Greater_Than_Or_Equals** — Greater_Than_Or_Equals — Greater Than Or Equals
  - **Is_Not_Null** — Is_Not_Null — Is Not Null
  - **Is_Null** — Is_Null — Is Null
  - **Less_Than** — Less_Than — Less Than
  - **Less_Than_Or_Equals** — Less_Than_Or_Equals — Less Than Or Equals
  - **Not_Contains** — Not_Contains
  - **Not_Equals** — Not_Equals — Not Equals

### RightEntity

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The field on the right entity for comparisons when comparing two entity fields. NULL when comparing against a literal value.
- **Possible values:**
  - **Calendar** — Calendar
  - **Config** — Config
  - **FulfillmentRoutingSpec** — FulfillmentRoutingSpec
  - **Location** — Location
  - **LocationProductInventory** — LocationProductInventory
  - **ProductItem** — ProductItem

### RightField

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Literal value for comparisons when comparing against a constant value. NULL when comparing two entity fields.

### RightValue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Literal value for comparisons when comparing against a constant value. NULL when comparing two entity fields.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulfmtRoutgCriteriaCondHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FulfmtRoutgCriteriaCondFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

