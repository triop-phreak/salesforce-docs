---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8bda455378c817d0750557d82a6982b2490e1b3bc9aec2f6001b5b4d6d607c53
title: FulfillmentWorkspaceItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentworkspaceitem.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentworkspaceitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03c56a7512e5ddefaf5496bd5556e0f944d7793a014f145401e97b8c15da7b07
products:
  - Revenue Cloud
---

# FulfillmentWorkspaceItem

Represents information about the attributes that are used in the definition for a fulfillment step group. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### FulfillmentStepDefinitionGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: For internal use only.

This field is a relationship field.

-   **Relationship Name**: FulfillmentStepDefinitionGroup
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentStepDefinitionGroup (the detail object)

### FulfillmentWorkspaceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the parent fulfillment workspace that's related to this record.

This field is a relationship field.

-   **Relationship Name**: FulfillmentWorkspace
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentWorkspace (the master object)

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the fulfillment workspace item.

### ShowOrder

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The display sequence value of the fulfillment workspace item.

