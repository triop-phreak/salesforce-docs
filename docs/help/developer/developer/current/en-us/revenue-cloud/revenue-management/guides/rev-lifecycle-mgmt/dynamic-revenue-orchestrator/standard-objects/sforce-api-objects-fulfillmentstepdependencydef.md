---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e84c662439e6ab59ca6105a07585b77a3eb10a670f6bf9418ef14b8ab59eee3a
title: FulfillmentStepDependencyDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentstepdependencydef.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepdependencydef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0863c15e9ca5237548608a21599bb93fd79f2c0e807b52b539f25f17caef744
products:
  - Revenue Cloud
---

# FulfillmentStepDependencyDef

Represents a dependency that must be created between two fulfillment step records. This object is available in API version 62.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CustomScope

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the custom scope when the dependency scope is set to custom. This field is available in API version 68.0 and later.

### DependencyScope

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The scope of the fulfillment step dependency definition. For example, Order or Order Item.

Valid values are:

-   `Bundle`
-   `LineItem`
-   `Plan`
-   `CrossPlan`
-   `Custom`

The default value is `Plan`.

### DependsOnStepDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The fulfillment step definition that must be executed before this step.

This field is a relationship field.

-   **Relationship Name**: DependsOnStepDefinition
-   **Refers To**: FulfillmentStepDefinition

### FulfillmentStepDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The identifier of the fulfillment step definition.

This field is a relationship field.

-   **Relationship Name**: FulfillmentStepDefinition
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentStepDefinition (the master object)

### IsCompensateInReverse

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the order to insert the compensated group steps is reversed when a fulfillment step is canceled (`true`) or not (`false`).

The default value is `false`. This field is available in API version 63.0 and later.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the fulfillment step dependency definition.

### PropagateStateToDependentStep

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The state that’s propagated to the dependent fulfillment step when the source fulfillment step is amended or canceled in the fulfillment plan.

Valid values are `Amended`, `Both`, `Canceled`, or `None`. This field is available in API version 63.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[FulfillmentStepDependencyDefChangeEvent](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[FulfillmentStepDependencyDefFeed](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-feed.md):** Feed tracking is available for the object.

**[FulfillmentStepDependencyDefHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[FulfillmentStepDependencyDefOwnerSharingRule](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-ownersharingrule.md):** Sharing rules are available for the object.

**[FulfillmentStepDependencyDefShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

