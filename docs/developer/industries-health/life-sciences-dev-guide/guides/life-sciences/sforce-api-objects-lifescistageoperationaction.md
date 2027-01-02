---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c36f4a09456e9f99763d2a22ae5d7a33410ea9173f682eb9e12e17cd4fd8aa5
title: LifeSciStageOperationAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescistageoperationaction.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescistageoperationaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c89c363f442fbd0215a769492cf6c8de847c1c87caf0f53751d65794ca070e99
products:
  - Life Sciences
---

# LifeSciStageOperationAction

Represents a junction between a stage operation and a stage action. This object defines a set of available stage actions in the context of a specific stage operation. This object is available in API version 65.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisplayOrder

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: Required. The order in which the stage operation action is displayed within the list of available stage operation actions.

### LifeSciStageActionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The stage action that the stage operation action is configured for.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageAction
- **Relationship Type**: Lookup
- **Refers To**: LifeSciStageAction

### LifeSciStageOperationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The stage operation associated with the stage operation action.

  This field is a relationship field.

- **Relationship Name**: LifeSciStageOperation
- **Relationship Type**: Master-detail
- **Refers To**: LifeSciStageOperation (the master object)

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. The name of the stage operation action record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.
