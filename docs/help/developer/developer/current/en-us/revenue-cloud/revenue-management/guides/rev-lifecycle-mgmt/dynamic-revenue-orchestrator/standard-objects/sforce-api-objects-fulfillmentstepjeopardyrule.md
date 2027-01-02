---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f38153453b59c112df696c099f3e1344f1aa254b77af71bec6e5ce5939cca5d8
title: FulfillmentStepJeopardyRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentstepjeopardyrule.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepjeopardyrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c7482ef9866b12483764895e74257d85b225d642b5cacbe06ad063b66b764eb
products:
  - Revenue Cloud
---

# FulfillmentStepJeopardyRule

Represents the duration and tolerance for the step in the fulfillment process to allow the overall tracking of rules and risks. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EstimatedDuration

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The estimated time to complete the fulfillment step.

### EstimatedDurationUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The unit of measurement that applies to the estimated time to complete the fulfillment step.

Valid values are `Days`, `Hours`, `Minutes`, or `Seconds`.

The default value is `Minutes`.

### FlowDefinition

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The flow definition that's associated with the `AutoTask` type of the fulfillment step.

### IntegrationDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The integration definition that's associated with the `Callout` type of the fulfillment step.

This field is a relationship field.

-   **Relationship Name**: IntegrationDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: IntegrationProviderDef

### JeopardyThreshold

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The value indicating the threshold after which the fulfillment step is in jeopardy.

### JeopardyThresholdUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The unit of measurement that applies to the jeopardy threshold value.

Valid values are `Days`, `Hours`, `Minutes`, or `Seconds`.

The default value is `Minutes`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: For internal use only.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: For internal use only.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: For internal use only.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: For internal use only.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### StepType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of fulfillment step that's affected by the jeopardy rule.

Valid values are `AutoTask`, `Callout`, `ManualTask`, `Milestone`, or `Pause`.

