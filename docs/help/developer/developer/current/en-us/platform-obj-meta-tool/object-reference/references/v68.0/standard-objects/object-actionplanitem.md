---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e58419f019bbefa4958723431fdd05342470a4303930b3ebe40e0805136c7f20
title: ActionPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-actionplanitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74d52aa7ba0ec54ac7c1a9128475a985d69509c2e756f2f64955f146bd92c02e
products:
  - Salesforce Platform
---
# ActionPlanItem

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ActionPlan
- **Relationship type:** masterdetail
- **Refers to:** [ActionPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplan.html)

### ActionPlanTemplateItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** ActionPlanTemplateItem
- **Relationship type:** relationship
- **Refers to:** [ActionPlanTemplateItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-actionplantemplateitem.html)

### DependencyStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0

### DisplayOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 51.0

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort

### ItemEntityType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 61.0

### ItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** Item
- **Relationship type:** polymorphic
- **Refers to:** AssessmentTask, DeliveryTask, [DocumentChecklistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-documentchecklistitem.html), [Event](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-event.html), FundingAwardRqmtSection, GenericVisitTask, IndividualApplicationTask, IntakeFormSection, OmniAssessmentTask, OtherComponentTask, PrvdEngmtComplianceCycle, [RecordAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordaction.html), SignatureTask, [Task](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-task.html)

### ItemState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the ActionPlanItem.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ActionPlanItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 63.0.

