---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd4811b3b169da8be1bfdc1edb6e6a1baf4ce7d452a27030510496baaea5d0e5
title: Learning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/mortarcaps-fields/sforce-api-objects-mortarcaps-learning.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mortarcaps-learning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe1119f8fd6d166b6d339d7c4261c5c333e9c1e1772e2d58233637086ddf2b7e
products:
  - Education
---

# Learning

Represents information that defines a training that can be made available as a course, program, or on-site experience, for a contact.  This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

These fields are available only if MortarCAPS Compliance and Configuration is turned on.

## Fields

### ResponsiblePersonId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact who is the primary person responsible for the learning.

    This field is a relationship field.

-   **Relationship Name**: ResponsiblePerson
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### EducationLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the level of the learning, based on the institution's classification system.
-   **Possible values**:

    -   `High School Diploma`
    -   `Some College No Degree`
    -   `Associate's Degree`
    -   `Bachelor's Degree`
    -   `Master's Degree`
    -   `Doctorate Degree`
    -   `No Formal Education`

