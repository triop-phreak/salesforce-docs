---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 407df2c35a2b9b64dfeed8951c5bce2290f365641c79e9387560bfd1e7792c88
title: AcctPlanPtcpStakeholder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-acctplanptcpstakeholder.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-acctplanptcpstakeholder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d359cbac7517f752e661aa2d07c31d825e32d4beba535c965a527d7e33084716
products:
  - Life Sciences
---

# AcctPlanPtcpStakeholder

Represents a junction between an account plan participant and an account plan stakeholder. Stores information about the account plan participant who collaborates with the account plan stakeholder for performing account plan tasks. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountPlanParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The account plan participant who collaborates with the account plan stakeholder for performing account plan tasks.

  This field is a relationship field.

- **Relationship Name**: AccountPlanParticipant
- **Relationship Type**: Master-detail
- **Refers To**: AccountPlanParticipant (the master object)

### AccountPlanStakeholderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The account plan stakeholder who collaborates with the account plan participant and influences the decisions of the account plan.

  This field is a relationship field.

- **Relationship Name**: AccountPlanStakeholder
- **Refers To**: AccountPlanStakeholder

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
- **Description**: The name of the account plan participant stakeholder record.

### ParticipantName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the referenced account plan participant, defined as a user or a group.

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
- **Description**: The name of the referenced stakeholder, defined as an account or a contact.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AcctPlanPtcpStakeholderChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AcctPlanPtcpStakeholderFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AcctPlanPtcpStakeholderHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
