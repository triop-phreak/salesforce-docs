---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6f08b9ab8af2fcf1e2acc1eb7441e43ccad9c4829a62174da71f834fd273876
title: PresentationPartyAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-presentationpartyaccess.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-presentationpartyaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c5d3f6bf85079ca61d04be49920b7a83a8cfd40b4ca3dfcf962645113da04e1
products:
  - Life Sciences
---

# PresentationPartyAccess

Represents the access-sharing details of a presentation with a healthcare professional, including an expiration date for that access. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccessIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A UUID that identifies the presentation to show and the user who the link is intended for when sales representatives send presentations as links in email content.

### AccessRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Required. Represents the role of the party (Account) in relation to the presentation, and define their level of access and permissions.
- **Possible values**:

  - `Approver`
  - `Author`
  - `Viewer`

### EffectiveEndDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date when access to the presentation expires.

### EffectiveStartDate

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date when access to the presentation begins.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Required. Name of the presentation party access.

### PartyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. Identifies the party with whom this record is shared, granting access to the presentation associated with this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Party
- **Refers To**: Account

### PresentationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. Indicates the reference to the presentation.

  This field is a relationship field.

- **Relationship Name**: Presentation
- **Relationship Type**: Master-detail
- **Refers To**: Presentation (the master object)

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The ID of the record in the external source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external source system from which the record was imported.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PresentationPartyAccessFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PresentationPartyAccessHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
