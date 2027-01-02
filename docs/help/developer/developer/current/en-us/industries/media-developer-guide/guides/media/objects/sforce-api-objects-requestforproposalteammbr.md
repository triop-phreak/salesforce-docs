---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c6f15f80d5973e871265ddde2c24b23a4b0b8086a1d3338b20b0d3e4cf15955
title: RequestForProposalTeamMbr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-requestforproposalteammbr.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-requestforproposalteammbr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64b7d934c83599d606fba79def8c987f7424aa053eca0b1f07ae987a5d4672d9
products:
  - Media
---

# RequestForProposalTeamMbr

Represents members of the service provider's team who manage request For proposals to generate opportunities and proposals. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the request for proposal team member record.

### RequestForProposalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the request for proposal associated with the request for proposal team member record. This field is a relationship field.
-   **Relationship Name**: RequestForProposal
-   **Relationship Type**: Master-detail
-   **Refers To**: RequestForProposal (the master object)

### TeamMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the ID of the team member associated with the request for proposal record. This field is a relationship field.
-   **Relationship Name**: TeamMember
-   **Refers To**: TeamMember

