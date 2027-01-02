---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afffb28e32606ebbc1d4f63b3ed3bc00bf85eecc7f34169852fbb231db935061
title: ProgramEnrlEligibilityCrit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/sforce-api-objects-programenrleligibilitycrit.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-programenrleligibilitycrit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 948aa611abc8f35984288dd2cac936c16ba618dbd67fe1083f40cb662b803195
products:
  - Life Sciences
---

# ProgramEnrlEligibilityCrit

Represents a junction between Program and Enrollment Eligibility Criteria objects. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EnrollmentEligibilityCritId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The enrollment eligibility criteria associated with the program enrollment eligibility criteria. This field is a relationship field.
-   **Relationship Name**: EnrollmentEligibilityCrit
-   **Refers To**: EnrollmentEligibilityCriteria

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether an enrollment eligibility criterion is mandatory (true) or optional (false).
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
-   **Description**: The name of the program enrollment eligibility criteria.

### ProgramId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The program associated with the program enrollment eligibility criteria. This field is a relationship field.
-   **Relationship Name**: Program
-   **Relationship Type**: Master-detail
-   **Refers To**: Program (the master object)

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the status of the program enrollment eligibility criteria.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of enrollment eligibility criteria.

