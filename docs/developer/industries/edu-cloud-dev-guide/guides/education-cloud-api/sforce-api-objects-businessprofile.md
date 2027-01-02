---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33bfb4b8b6999b471bf137a7eafcc4fc30c7a72d39b4e30b74bcdf32c2244587
title: BusinessProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-businessprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-businessprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd031363de355fbc90ef42f4fa32441d6b821ae83abe5e253e71d1a4bc7d486a
products:
  - Education
---

# BusinessProfile

Represents details about the business on the license or permit application. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the institution.

### Format

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the education format offered at the institution.
-   **Possible values**:

    -   `Hybrid`
    -   `In person`
    -   `Virtual`

### GradesOffered

-   **Type**: multipicklist
-   **Properties**: Create, Filter, Nillable, Restricted picklist, Update
-   **Description**: Specifies the grades offered at the institution.
-   **Possible values**:

    -   `1`
    -   `10`
    -   `11`
    -   `12`
    -   `2`
    -   `3`
    -   `4`
    -   `5`
    -   `6`
    -   `7`
    -   `8`
    -   `9`
    -   `EY`
    -   `K`
    -   `KS1`
    -   `KS2`
    -   `KS3`
    -   `KS4`
    -   `P`
    -   `PK3`
    -   `PK4`

### GradesOfferedSummary

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The summary of the grades offered at the institution.

### ImageUrl

-   **Type**: url
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The URL to an image for the institution.

### InstitutionType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the institution's type.
-   **Possible values**:

    -   `Charter`
    -   `Private`
    -   `Public`

### IsPubliclySearchable

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the business profile is publicly searchable (true) or not (false).
-   **Default value**: `false`

### Region

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the region where the institution is located.

### ShortDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The short description of the institution.

