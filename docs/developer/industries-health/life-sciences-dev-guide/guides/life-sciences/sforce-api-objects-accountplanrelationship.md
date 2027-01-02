---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79391fb3ecf694bea0fddc2a3e53a08816b5746c5ef1ed075aface5922c67666
title: AccountPlanRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-accountplanrelationship.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-accountplanrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3321d3119f7bda9af6701f592ac2cea3db2e43afe3996d59109a2b86ccca61c
products:
  - Life Sciences
---

# AccountPlanRelationship

Represents the relationship between multiple account plans for key account management. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The primary account plan associated with a particular account plan.

  This field is a relationship field.

- **Relationship Name**: AccountPlan
- **Relationship Type**: Master-detail
- **Refers To**: AccountPlan (the master object)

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
- **Description**: The name of the account plan relationship record.

### RelatedAccountPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The related account plan associated with an account plan.

  This field is a relationship field.

- **Relationship Name**: RelatedAccountPlan
- **Refers To**: AccountPlan

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AccountPlanRelationshipChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AccountPlanRelationshipFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AccountPlanRelationshipHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
