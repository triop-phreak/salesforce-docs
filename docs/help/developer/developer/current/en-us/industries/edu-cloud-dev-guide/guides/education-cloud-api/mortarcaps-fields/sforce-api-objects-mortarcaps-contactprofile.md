---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eafed96ffcf590095a36202238e30bd15af681b443de274e4d132f257b5a2cea
title: ContactProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-contactprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-contactprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 066122f8aa797c9dea5ad192fe511a6b0e456355ec3cd89f0182681b39c7471d
products:
  - Education
---

# ContactProfile

Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### YearArrivedInCountry

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The year when the applicant arrived in the country where the institution is located.

### Parent1EducationLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the highest level of education obtained by the applicant's first parent or guardian.
-   **Possible values**:

    -   `01`—01 - Yes
    -   `02`—02 - No
    -   `03`—03 - No response given
    -   `97`—97 - Not known
    -   `98`—98 - Prefer not to say
    -   `99`—99 - Not available

### Parent2EducationLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the highest level of education obtained by the applicant's second parent or guardian.
-   **Possible values**:

    -   `01`—01 - Yes
    -   `02`—02 - No
    -   `03`—03 - No response given
    -   `97`—97 - Not known
    -   `98`—98 - Prefer not to say
    -   `99`—99 - Not available

