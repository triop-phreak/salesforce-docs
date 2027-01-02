---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f622b20b5961b755326f06e360704bc7b49cb195c4f3fa9c5aa1215bbb026597
title: FulfillmentFalloutRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentfalloutrule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentfalloutrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fd7ab00ad0d93172799b90b895aa580cb34588a64cbc8701cf9f1ca7d83853a
products:
  - Revenue Cloud
---

# FulfillmentFalloutRule

Represents the fulfillment fallout handling rule. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ErrorCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The failure error code of the fulfillment step that's associated with the rule.

### FalloutQueueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The fallout queue that's associated with the fallout task. This field is available in API version 62.0 and later.

This field is a relationship field.

-   **Relationship Name**: FalloutQueue
-   **Refers To**: Group

### FlowDefinitionName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the flow definition that's associated with the `AutoTask` type of fulfillment step.

### IntegrationDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The integration definition that's associated with the `Callout` type of fulfillment step.

This field is a relationship field.

-   **Relationship Name**: IntegrationDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: IntegrationProviderDef

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date when a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the flow definition that's associated with the `AutoTask` type of fulfillment step.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created the fulfillment record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### RetriesAllowed

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of times a retry policy is run before the fulfillment step is considered failed.

### RetryIntervals

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The interval after which the selected retry policy is run when the fulfillment step fails. This field is available in API version 62.0 and later.

### RetryPolicy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the retry policy used when the fulfillment step fails.

Valid value is:

-   `Immediate`
-   `Monotonous`
-   `Staggered`

### StepType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of fulfillment step associated with the fallout rule.

Valid values are `AutoTask`, `Callout`, `ManualTask`, `Milestone`, or `Pause`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[FulfillmentFalloutRuleHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

**[FulfillmentFalloutRuleShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

