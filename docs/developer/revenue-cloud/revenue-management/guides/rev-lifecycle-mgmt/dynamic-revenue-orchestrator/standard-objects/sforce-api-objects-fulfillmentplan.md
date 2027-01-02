---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 919939f19ea785d8122ad58860afc33ea71300f596c23a90391a8e4e49e23bb8
title: FulfillmentPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentplan.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e41036fc37111aaea9c16d89178bd0c8f2f6bfe9d53bd7775d27d869deabfe9
products:
  - Revenue Cloud
---

# FulfillmentPlan

Represents a set of steps to be created to fulfill the order. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActualCompletionDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the fulfillment plan completed, determined by the latest completion time among its final steps. This field is available in API version 69.0 and later.

### ActualStartDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the fulfillment plan started. If no start time was recorded prior to plan completion, this defaults to the earliest step start time or the plan completion time. This field is available in API version 69.0 and later.

### ExecutionUserId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: For internal use only.
-   **Relationship Name**: ExecutionUser
-   **Refers To**: User

### IsManuallyOverridden

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the fulfillment plan was manually modified after it was composed and no longer matches the generated plan. This field is available in API version 69.0 and later.

The default value is `false`.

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
-   **Description**: The name of the fulfillment plan.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who created the record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### Priority

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The priority of the fulfillment plan execution. This field is available in API version 63.0 and later.

Valid values are `Default`, `High`, or `Bulk`.

### SourceIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update, idLookup (Available in API version 64.0 and later)
-   **Description**: For internal use only.

### SourceType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The type of source for the fulfillment plan. This field is available in API version 62.0 and later.

### State

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the fulfillment plan.

Valid values are `Completed`, `InProgress`, or `NotStarted`.

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The business that uses Fulfillment Orchestration.

Valid values are `IntegrationOrchestrator`, `Generic`, or `StageManagement`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[FulfillmentPlanChangeEvent](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-change-event.md):** Change events are available for the object.

**[FulfillmentPlanHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object starting API version 65.0.

**[FulfillmentPlanShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

