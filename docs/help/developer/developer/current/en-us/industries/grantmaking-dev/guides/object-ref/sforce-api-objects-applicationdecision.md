---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b359f01d6a6b0ed57e63d2050b338cf12495538f970a4ff1bfa8cf3753c750a
title: ApplicationDecision
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-applicationdecision.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-applicationdecision.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0d7282a7dbcefa598537019d7da2396e6d7f721263f1da8bcd4f4485266ef07
products:
  - Nonprofit
---

# ApplicationDecision

Represents a final decision performed for the specified Application. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Application system permission is assigned to users.

## Fields

### ApplicationDecision

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the decision for the application.
- **Possible values**:

  - `Award`
  - `Deny`

### ApplicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the application.

  This field is a polymorphic relationship field.

- **Relationship Name**: Application
- **Relationship Type**: Lookup
- **Refers To**: IndividualApplication

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The information about the decision provided on the application.

### DecisionAuthorityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user responsible for the application decision.

  This field is a relationship field.

- **Relationship Name**: DecisionAuthority
- **Relationship Type**: Lookup
- **Refers To**: User

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the preliminary application.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner who owns the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PreliminaryApplicationRefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the preliminary application reference.

  This field is a relationship field.

- **Relationship Name**: PreliminaryApplicationRef
- **Relationship Type**: Lookup
- **Refers To**: PreliminaryApplicationRef

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationDecisionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [ApplicationDecisionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ApplicationDecisionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ApplicationDecisionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ApplicationDecisionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
