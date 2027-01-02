---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f5cee8c48ea06ca50dcc99d2224ef5b4572d1ff4eefdbd81298fca190c8591e
title: AssessmentTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assessmenttask.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assessmenttask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a5436ed3d4a6459238244f46902c5e6baaa178583d15f44043724dea3b2d58c
products:
  - Consumer Goods
---
# AssessmentTask

Perform activities such as planogram check, inventory check, promotion check, in-store survey, or custom task in stores to capture information.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountableId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The accountable user or user group for the task.

This is a polymorphic relationship field.

**Relationship Name:** Accountable

**Relationship Type:** Lookup

**Refers To:** User

### AdditionalRefRecordId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Represents additional information about related records, such as the care program with which the assessment task is associated.

This is a relationship field.

**Relationship Name:** AdditionalRefRecord

**Relationship Type:** Lookup

**Refers To:** CareProgram,FtestMain

### AssessmentTaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The assessment task definition that is referenced for the task. This field is a relationship field.

**Relationship Name:** AssessmentTaskDefinition

**Relationship Type:** Lookup

**Refers To:** AssessmentTaskDefinition

### AssignedToId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Represents the user that's assigned the task. This field is a polymorphic relationship field. In Health Cloud, this field and is available in API version 58.0 and later.

**Relationship Name:** AssignedTo

**Relationship Type:** Lookup

**Refers To:** Group, User

### Category

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the type of assessment task.

### Comments

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Comments from the admin to the user.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of task that has to be performed at the store.

### DueDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the assessment task is due.

### EndTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time when the assessment task is completed.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit of the task.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsAdhocTask

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** This field identifies tasks which are added in adhoc manner

### IsRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicate whether a task must be completed to complete a visit. The default value is False. In Health Cloud, this field is available in API version 48.0 and later.

### IsVisibleInPlanner

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Is Visible In Planner

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Unique identification of the task.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who owns this assessment template. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ParentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The visit associated with an assessment task. This field is a relationship field. In Health Cloud, this field is available in API version 48.0 and later.

**Relationship Name:** Parent

**Relationship Type:** Lookup

**Refers To:** Visit

### PartyReferenceRecordId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Party Reference Record

This is a polymorphic relationship field.

**Relationship Name:** PartyReferenceRecord

**Relationship Type:** Lookup

**Refers To:** Account

### Priority

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Priority of the assessment task

### ReferenceRecordId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Represents the record with which the associated task is related. This field is a polymorphic relationship field. In Health Cloud, this field is available in API version 58.0 and later.

**Relationship Name:** ReferenceRecord

**Relationship Type:** Lookup

**Refers To:** ActionPlan, Asset, Order, Product2, Tour

### SequenceNumber

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The sequence in which the tasks must be performed. In Health Cloud, this field is available in API version 48.0 and later.

### SourceSystemIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The identifier of the record in the source system. This field is available with the Life Sciences Cloud for Customer Engagement Add-on license in API version 65.0 and later.

### SourceSystemName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the system from which data is loaded into this object. This field is available with the Life Sciences Cloud for Customer Engagement Add-on license in API version 65.0 and later.

### StartTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Time when the task was started by a field rep.

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** View the status of a task. Possible values are: Completed InProgress —In Progress NotStarted —Not Started Skipped. The default value is Not Started . In Health Cloud, this field is available in API version 48.0 and later.

Possible values are:

-   `Cancelled`
-   `Completed`
-   `Incomplete`
-   `InProgress`
-   `NotStarted`

### TaskDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the task definition associated with the assessment task. This field is a polymorphic relationship field.

**Relationship Name:** TaskDefinition

**Relationship Type:** Lookup

**Refers To:** DeliveryTask, OtherComponentTask, RecordAction, SignatureTask, Task

### TaskType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort

**Description:** Type of a task that the sales rep can perform during the visit. In Life Sciences Cloud, the task type must match the task type of the assessment task definition. Possible values are: ConductInStoreSurveys InventoryCheck Other PlaceOrder PlanogramCheck PromotionCheck ComponentTask —Component Task DeliveryTask —Delivery Task Other RecordAction —Record Action SignatureTask —Signature Task

Possible values are:

-   `AccountTask`
-   `AssetAudit`
-   `ComponentTask`
-   `ConductInStoreSurveys`
-   `DeliveryTask`
-   `InventoryCheck`
-   `Other`
-   `PictureAudit`
-   `PlaceOrder`
-   `PlanogramCheck`
-   `PromotionCheck`
-   `RecordAction`
-   `SafetyCheck`
-   `SignatureTask`
-   `Task`
-   `VehicleCheck`

### VisitSpecId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related visit specification

This is a relationship field.

**Relationship Name:** VisitSpec

**Relationship Type:** Lookup

**Refers To:** VisitSpec

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssessmentTaskHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AssessmentTaskOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AssessmentTaskShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
