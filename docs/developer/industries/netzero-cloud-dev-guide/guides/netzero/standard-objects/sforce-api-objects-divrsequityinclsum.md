---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33f3e5d828049f82526879e6708c4010f389f918c43d1b31e4932b5c13501d55
title: DivrsEquityInclSum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-divrsequityinclsum.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-divrsequityinclsum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50fdc22db07694cb7ccce0dbcb01fe77e9695a40538fdcabfdce0898df75412f
products:
  - Net Zero
---

# DivrsEquityInclSum

Represents information that indicates the quantitative view of the organization based on the employee gender, age group, and other fairness indicators. This object is available in API version 57.0 and later.

**note:** Our platform provides you with the option to track data that you deem appropriate. We don't mandate or require you to enter any specific data. The decision to enter and track information, as well as the nature and extent of that data, rests solely with you.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AgeGroup

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the age group of an employee.
-   **Possible values**:

    -   `30-50 years`
    -   `< 30 years`
    -   `> 50 years`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the employee statistics.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The reporting period for which the employee statistics are generated. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Relationship Type**: Lookup
-   **Refers To**: DisclsReportingPeriod

### DiversityCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the category of employee.
-   **Possible values**:

    -   `Remuneration`
    -   `Representation`

### DiversityType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of employee.
-   **Possible values**:

    -   `Ability`
    -   `Gender`
    -   `Race or Ethnicity`
    -   `Sexual Orientation`

### EmployeeCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total number of employees.

### EmployeePercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of employees according to the unique combination of category and type based on gender, age group, race and location.

### EmployeeType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of employee that is a part of the fairness statistic.
-   **Possible values**:

    -   `Employees`
    -   `Governance Body Members`
    -   `Leadership`

### EmploymentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of employment that's included in the fairness statistic.
-   **Possible values**:

    -   `All`
    -   `Full Time Equivalent`
    -   `Full-Time`
    -   `Non-Employee`
    -   `Non-Guaranteed Hours`
    -   `Part-Time`
    -   `Permanent`
    -   `Temporary`

### Gender

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the gender of an employee.
-   **Possible values**:

    -   `Female`
    -   `Male`
    -   `Non-Binary`
    -   `Not Disclosed`
    -   `Other`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Location

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the location of an employee.

### ManagementLevel

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the management level of the employee.
-   **Possible values**:

    -   `Middle Management`
    -   `Senior Management`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Race

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the race of an employee.

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as a subsidiary company. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DivrsEquityInclSumChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [DivrsEquityInclSumFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [DivrsEquityInclSumHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [DivrsEquityInclSumShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

