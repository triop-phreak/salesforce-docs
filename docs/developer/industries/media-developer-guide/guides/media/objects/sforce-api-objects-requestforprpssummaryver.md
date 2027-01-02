---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22b0c316a0aa6f8e2ae731b407b273d18e2fe8af845465c0266242dcde5eabb2
title: RequestForPrpsSummaryVer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-requestforprpssummaryver.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-requestforprpssummaryver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09cb6422795245f08768431c7279695cbca6ccf298d8113d22d5cf45feabee75
products:
  - Media
---

# RequestForPrpsSummaryVer

Represents the summary of the proposal requirements, contained within multiple documents, that a client submits to service providers. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Budget

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Stores the budget specified in the Request For Proposal Summary record.

### BusinessProblems

-   **Type**: currency
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the details of the current business problems faced by the client.

### DataPrivacyRequirements

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the data privacy requirements specified in the Request For Proposal Summary version record.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the description of the Request for Proposal summary version record.

### Discrepancies

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the discrepancies in the Request For Proposal Summary version record.

### DueBy

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the date by which the Request For Proposal Summary record must be ready.

### Goals

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the goals of the Request for Proposal summary record.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### LegalRequirements

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the legal requirements specified in the Request For Proposal summary version record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: Stores the name of the Request for Proposal summary version record.

### PredecessorId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Stores the ID of the previously active summary version before the new version is inserted.

### RequestForProposalId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Stores the ID of the Request for Proposal associated with the summary version record.

### ResponseFormat

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Stores the client response format for the Request For Proposal in the summary version record.

### Version

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Stores the version of the Request for Proposal summary version record.

