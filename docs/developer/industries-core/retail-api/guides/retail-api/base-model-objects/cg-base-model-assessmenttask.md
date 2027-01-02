---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1d9b2989c2cfc2e7f90ef9901ce993f40fefcc83e82dd3a6585b7ad2aff2835
title: AssessmentTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-assessmenttask.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9ef7ed0bf5146287f5ebe7ee2a29820e29d6b0e62d94695a740559f41469f12
products:
  - Consumer Goods
---

# AssessmentTask

Perform activities such as planogram check, inventory check, promotion check, in-store survey, or custom task in stores to capture information. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AssessmentTaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The assessment task definition that is referenced for the task. This field is available in API version 48.0 and later.

This is a relationship field.

**Relationship Name:** AssessmentTaskDefinition

**Relationship Type:** Lookup

**Refers To:** AssessmentTaskDefinition

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of task that has to be performed at the store.

### EndTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Time when the task is completed by a field rep. This field is available in API version 49.0 and later.

### IsRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicate whether a task must be completed to complete a visit. This field is available in API version 48.0 and later.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Unique identification of the task.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the assessment task record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ParentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The visit associated with an assessment task.This field is available in API version 48.0 and later.

This is a relationship field.

**Relationship Name:** Parent

**Relationship Type:** Lookup

**Refers To:** Visit

### SequenceNumber

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The sequence in which the tasks must be performed. This field is available in API version 48.0 and later.

### StartTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Time when the task is started by a field rep. This field is available in API version 49.0 and later.

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** View the status of a task. This field is available in API version 48.0 and later.

Possible values are:

-   `NotStarted`
-   `InProgress`
-   `Completed`

### TaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reference to related records such as signature task, delivery task, other Component task, flow, and SFDC task. This field is a polymorphic relationship field. This field is available in API version 48.0 and later.

This is a polymorphic relationship field.

**Relationship Name:** TaskDefinition

**Relationship Type:** Lookup

**Refers To:** DeliveryTask, OtherComponentTask, RecordAction, SignatureTask, Task

### TaskType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** Type of a task that the sales rep can perform during the visit. The task type must match the task type of the assessment task definition.

Possible values are:

-   `InventoryCheck`
-   `PlanogramCheck`
-   `PromotionCheck`
-   `ConductInStoreSurveys`
-   `PlaceOrder`
-   `RecordAction`
-   `Other`
-   `Task`
-   `SignatureTask`
-   `DeliveryTask`
-   `ComponentTask`
