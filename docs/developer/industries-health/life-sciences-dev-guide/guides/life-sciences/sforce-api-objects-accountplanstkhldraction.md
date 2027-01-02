---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 156e30f9298ac45fb2628a660ebfc0f5b0afcc8af5ea95f65f187c7ea504775d
title: AccountPlanStkhldrAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-accountplanstkhldraction.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-accountplanstkhldraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63f18a84448e57ffb45623842771ec9fcf503ff8f44fada4aecdb85c97ea7663
products:
  - Life Sciences
---

# AccountPlanStkhldrAction

Represents a junction between an account plan stakeholder and an action. Stores information about an action for an account plan that's associated with a stakeholder. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountPlanStakeholderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The account plan stakeholder for whom the action is performed.

  This field is a relationship field.

- **Relationship Name**: AccountPlanStakeholder
- **Relationship Type**: Master-detail
- **Refers To**: AccountPlanStakeholder (the master object)

### ActionReferenceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The action plan or action plan item referencing an action to be performed for the account plan stakeholder.

  This field is a polymorphic relationship field.

- **Relationship Name**: ActionReferenceRecord
- **Refers To**: ActionPlan, ActionPlanItem

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the account plan stakeholder action record.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### StakeholderName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the referenced stakeholder, defined as an account or contact.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AccountPlanStkhldrActionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.
