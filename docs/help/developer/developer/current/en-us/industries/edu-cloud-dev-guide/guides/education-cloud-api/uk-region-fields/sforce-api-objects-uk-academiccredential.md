---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 593ba8787ea46c1870773e0df1903f119a2430543605552b6c21b72ef0e2b522
title: AcademicCredential
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/uk-region-fields/sforce-api-objects-uk-academiccredential.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-uk-academiccredential.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 241db4f45de2e38de20415dabcee07caadbb954c1ce9b902ff3c94c6318801b3
products:
  - Education
---

# AcademicCredential

A credential which can be earned by learners. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if United Kingdom Compliance and Configuration is turned on.

## Fields

### AwardingBodyIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the awarding body for the academic credential.

### FieldOfStudy

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The field of study that's associated with the academic credential.

### FieldOfStudyPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the overall academic credential that's related to the field of study.

### IttSpecialization

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Identifies the Initial Teacher Training specialization that's associated with the academic credential.
-   **Possible values**:

    -   `01`—Teacher training subject specialism

### QualificationCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type and level of the qualification that's associated with the academic credential.

