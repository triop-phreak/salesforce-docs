---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59e7177e1d698b67eea52cb9d0fbed5c763eddd77de1c1410c3fc30b8e915279
title: AppFormEvalSectionPtcp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-appformevalsectionptcp.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-appformevalsectionptcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd54bdf6e50bd62083a43516cb61f05351d0b26400006313a696a20c98adb41b
products:
  - Public Sector
---

# AppFormEvalSectionPtcp

Represents information about a user or group of participants who have read or write access to an application form evaluation section. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and Track Applications is turned on.

## Fields

### ApplicationFormEvalSectionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the related Application Form Evaluation Section.

    This field is a relationship field.

-   **Relationship Name**: ApplicationFormEvalSection
-   **Relationship Type**: Master-detail
-   **Refers To**: ApplicationFormEvalSection (the master object)

### Comments

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The additional information about why the Application Form Evaluation Section record was shared with the participant.

### IsParticipantActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines if the associated participant is active for the purposes of Compliant Data Sharing (CDS).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique name of the evaluation section participant.

### ParticipantId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The associated participant with whom to share the Application Form Evaluation Section.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Participant
-   **Refers To**: Group, User

### ParticipantRoleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the role of the associated participant, which determines how the Application Form Evaluation Section record is shared. For example, a participant role that determines that the record is shared as read-only.

    This field is a relationship field.

-   **Relationship Name**: ParticipantRole
-   **Refers To**: ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AppFormEvalSectionPtcpChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [AppFormEvalSectionPtcpFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [AppFormEvalSectionPtcpHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [AppFormEvalSectionPtcpOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [AppFormEvalSectionPtcpShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

