---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 223786d761e6dd14c9de94ca7cd1bafb440ebb9dc2beba41341380d2354f7f83
title: PartyPublication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-partypublication.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-partypublication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e651f6e63b27b9c5afa40a584e691cc62a81823991e4d200fb67cd022e1f6880
products:
  - Life Sciences
---

# PartyPublication

Represents the details of a party's publication.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CitationCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of citations the publication has. This field is available in Account Management feature in API version 65.0 and later.

### ImpactFactor

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The number of times the publication is listed. This field is available in Account Management feature in API version 65.0 and later.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last referenced a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### ListingPlatformType

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The listing platform the publication is listed on. This field is available in Account Management feature in API version 65.0 and later.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the party publication.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the user who owns this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PartyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID associated with party publication.

  This field is a polymorphic relationship field.

- **Relationship Name**: Party
- **Refers To**: Account, HealthcareProvider, Individual

### PartyRoleType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The role of the author of the publication. Examples include the primary or secondary author. This field is available in Account Management feature in API version 65.0 and later.

### PublicationCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The publication category of where the publication was published. This field is available in Account Management feature in API version 65.0 and later.

### PublicationDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from which the publication is available.

### PublicationIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The external ID associated with the publication.

### PublishedOn

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The source where the publication was published, if it appears in multiple journals.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: That status of the publication. This field is available in Account Management feature in API version 65.0 and later.

### Summary

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The summary of the publication.

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The full title of the publication.

### Url

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The link or URL to the publication.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyPublicationChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [PartyPublicationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PartyPublicationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PartyPublicationShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
