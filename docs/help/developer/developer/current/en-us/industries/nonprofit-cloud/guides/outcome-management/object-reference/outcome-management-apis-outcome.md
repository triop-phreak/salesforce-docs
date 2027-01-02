---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cc30d31f8a8e06307ba249aedd4d5e7a2918a5f224dc79ec5ed4cbd71384d74
title: Outcome
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/outcome-management/object-reference/outcome-management-apis-outcome.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/outcome-management-apis-outcome.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa64ed836bd1ea298b2a6e0deb5124cd82f46140b93b896369da20f0f88c92bd
products:
  - Nonprofit
---

# Outcome

Represents information about the expected change in participants that is driven by the organization's activity. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products that include the Outcome Management license where Outcome Management is enabled and the Manage Outcomes system permission is assigned to users.

## Fields

### Description

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The description of the outcome.

### IntendedDirection

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the intended direction of change in the behavior, knowledge, skills, status, or level of functioning that's detailed in the outcome.
- **Possible values**:

  - `Decrease`
  - `Increase`
  - `Maintain`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last referenced this outcome.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Date and time when a user last viewed this outcome.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the outcome.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns the outcome.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### SourceName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source that initially defined the outcome. For example, United Nations Sustainable Development Goals (UNSDG).

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the outcome.
- **Possible values**:

  - `Active`
  - `Canceled`
  - `Completed`
  - `Planned`

### Term

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the term for which the outcome is defined.
- **Possible values**:

  - `Long-Term`
  - `Medium-Term`
  - `Short-Term`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OutcomeFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [OutcomeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [OutcomeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [OutcomeShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
