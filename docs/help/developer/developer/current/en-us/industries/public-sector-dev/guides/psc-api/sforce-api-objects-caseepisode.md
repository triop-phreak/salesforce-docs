---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fbcf109797eb442e339484deaf6904dfdd7eb2ee0709b90c088761f5004a3c1
title: CaseEpisode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-caseepisode.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-caseepisode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8362aa54d6e7ddfbcdfde25d0228471076797b8970207d77a7d0a5d66dcae019
products:
  - Public Sector
---

# CaseEpisode

Represents the episode linked to a case or a case proceeding result, where a business or person or license is the subject. This object is available in API version 58.0 and later.

This object has the following fields.

## Fields

### AddressId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The address where the subject is being removed from or placed at.

    This field is a relationship field.

-   **Relationship Name**: Address
-   **Relationship Type**: Lookup
-   **Refers To**: Address

### CaseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Specifies the case associated with the case episode.

    This field is a relationship field.

-   **Relationship Name**: Case
-   **Relationship Type**: Lookup
-   **Refers To**: Case

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the case episode.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: End date of the case episode.

### EpisodeAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies business or person account who are involved in the removal or placement of the subject.

    This field is a relationship field.

-   **Relationship Name**: EpisodeAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### EpisodeReasonId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The situation that led to the case episode.

    This field is a relationship field.

-   **Relationship Name**: EpisodeReason
-   **Relationship Type**: Lookup
-   **Refers To**: CaseProceedingResult

### EpisodeSubType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the subtypes of the case episode.
-   **Possible values**:

    -   `Foster Care Organization`
    -   `Foster Care Family`
    -   `Home Parents`
    -   `Prison`
    -   `Specified Relative`

### EpisodeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the types of case episode.
-   **Possible values**:

    -   `Detention`
    -   `Eviction`
    -   `Placement`
    -   `Probation`
    -   `Removal`
    -   `Revocation`
    -   `Suspension`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the case episode record.

### RelatedEpisodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the relationship between all related case episodes.

    This field is a relationship field.

-   **Relationship Name**: RelatedEpisode
-   **Relationship Type**: Lookup
-   **Refers To**: CaseEpisode

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Start date of the case episode.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the case episode.
-   **Possible values**:

    -   `Closed`
    -   `In Progress`
    -   `Open`

### StatusChangeReason

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the reason for changing the status of the case episode.

### SubjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Specifies the subject involved in the case episode.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Subject
-   **Relationship Type**: Lookup
-   **Refers To**: Account, BusinessLicense, Contact
