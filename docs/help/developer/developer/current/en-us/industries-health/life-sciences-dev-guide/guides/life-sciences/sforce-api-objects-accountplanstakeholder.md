---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38ec85821b7fb194f0bd09c6a61f268d09632ff9ec6689021c683c66388f8abd
title: AccountPlanStakeholder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-accountplanstakeholder.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-accountplanstakeholder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c85c2675a39895015f9e24c90a3322642cf4c3c28c7ac9a4fb51e9a0a26c6cbf
products:
  - Life Sciences
---

# AccountPlanStakeholder

Represents the key individuals who can influence an account's actions or have a vested interest in its outcomes. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountPlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The account plan associated with the stakeholder.

  This field is a relationship field.

- **Relationship Name**: AccountPlan
- **Relationship Type**: Master-detail
- **Refers To**: AccountPlan (the master object)

### AccountPlanObjectiveId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account plan objective associated with the stakeholder.

  This field is a relationship field.

- **Relationship Name**: AccountPlanObjective
- **Refers To**: AccountPlanObjective

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional comments or notes relevant to the stakeholder, such as their communication preferences, key interests, or past interactions with the company.

### InfluenceLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the level of influence that the stakeholder has within their organization or network, which can impact their ability to affect decisions or drive adoption of products or services.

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
- **Description**: The name of the account plan stakeholder record.

### RoleType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the type of professional role or title of the stakeholder, such as pharmacist and manager.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object.

### StakeholderRefnRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The stakeholder record associated with the account plan stakeholder.

  This field is a polymorphic relationship field.

- **Relationship Name**: StakeholderReferenceRecord
- **Refers To**: Account, Contact

### Strength

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the perceived level of support or advocacy the stakeholder has for the company, its products, or its initiatives.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AccountPlanStakeholderChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AccountPlanStakeholderFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AccountPlanStakeholderHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
