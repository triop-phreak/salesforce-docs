---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c400f0fc19dcf3978c3531e4046f6d61e3fe7278877a65219f7fef9f7ff4bfa
title: ActionPlanItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-actionplanitem.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplanitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b04317b355efc60a79d717d1129d620d7b39ee2e46d65a28ac2863a291458ca
products:
  - Consumer Goods
---

# ActionPlanItem

Represents the instance of an action plan item. This object is available in API version 44.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Fields

### ActionPlanId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the action plan that this item belongs to.

This is a relationship field.

**Relationship Name:** ActionPlan

**Relationship Type:** Master-Detail

**Refers To:** ActionPlan

### ActionPlanTemplateItemId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The ID of the action plan template item this item was created from.

This is a relationship field.

**Relationship Name:** ActionPlanTemplateItem

**Relationship Type:** Lookup

**Refers To:** ActionPlanTemplateItem

### AssignedToId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update



This is a polymorphic relationship field.

**Relationship Name:** AssignedTo

**Relationship Type:** Lookup

**Refers To:** Group, User

### DependencyStatus

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort

**Description:** The dependency status of the action plan item.

Possible values are:

-   `None`
-   `WaitingOnPrevious`
-   `Created`
-   `Error`

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The order in which tasks are displayed.

### IsRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether this action plan item is required or not.

### ItemEntityType

**Type:** picklist

**Properties:** Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The type of object used with the item. This field is available in API version 61.0 and later.

Possible values are:

-   `AssessmentTask`
-   `DeliveryTask`
-   `DocumentChecklistItem`
-   `Event`
-   `OtherComponentTask`
-   `RecordAction`
-   `SignatureTask`
-   `Task`

### ItemId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The ID of the record created by this action plan item. This field is a polymorphic relationship field.

This is a polymorphic relationship field.

**Relationship Name:** Item

**Relationship Type:** Lookup

**Refers To:** AssessmentTask, DeliveryTask, DocumentChecklistItem, Event, OtherComponentTask, RecordAction, SignatureTask, Task

### ItemState

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The action plan item's work state.

Possible values are:

-   `Pending`
-   `InProgress`
-   `Completed`
-   `Canceled`
-   `Deleted`
-   `Skipped`

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of this action plan item.
