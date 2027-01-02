---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0b0a1957ed78dd7273883c65825d32b9e587c49fc669a9810550b60c47fe400
title: FulfmtRoutgCriteriaActnVar
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-fulfmtroutgcriteriaactnvar.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteriaactnvar.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec3fa46f6f3e4036b48eb706b464b752e4046513a7cdfc34cb4778c3ee038f74
products:
  - Salesforce Platform
---
# FulfmtRoutgCriteriaActnVar

Maps variable identifiers used in fulfillment criteria action expressions to entity fields. Stores the binding between symbolic variable names (e.g., $availableCapacity, $location) in action expression and the actual entity and field paths (e.g., Location.availableCapacity) used at runtime.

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

### Entity

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The name of the object that contains the field being referenced. For example "Order" or "OrderItem". This identifies the context object that the field value is retrieved from at runtime. Must match an object name in the system.
- **Possible values:**
  - **Calendar** — Calendar
  - **Config** — Config
  - **FulfillmentRoutingSpec** — FulfillmentRoutingSpec
  - **Location** — Location
  - **LocationProductInventory** — LocationProductInventory
  - **ProductItem** — ProductItem

### Field

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the specific field within the object that this variable maps to. For example "availableCapacity". For filter rules where the action expression reference an object instead of a specific field, this can be null. For weighted rules with mathematical expressions, this field is required and must reference a numeric field. Must match a field name on the specified object.

### FulfmtRoutgCriteriaId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** A foreign key reference to the parent FulfillmentRoutingCriteria entity. Each action variable must belong to exactly one rule.

This field is a relationship field.
- **Relationship name:** FulfmtRoutgCriteria
- **Relationship type:** masterdetail
- **Refers to:** [FulfmtRoutgCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fulfmtroutgcriteria.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the variable. The name isn't required to be unique and can be customized by users.

### VariableName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The variable identifier that's used in the action expression. This is the symbolic name that appears in the action_expression field of the parent rule. For example $availableCapacity, $location. Must include the `$` prefix to distinguish it from numeric condition identifiers. Must be unique within a rule.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [FulfmtRoutgCriteriaActnVarHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [FulfmtRoutgCriteriaActnVarFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

