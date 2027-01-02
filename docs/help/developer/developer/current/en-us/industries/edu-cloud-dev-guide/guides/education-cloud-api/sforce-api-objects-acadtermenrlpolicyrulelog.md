---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db414eab01d55df8d0e59912361ebafa084fba56a8d60e46f5039cd15e51e728
title: AcadTermEnrlPolicyRuleLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-acadtermenrlpolicyrulelog.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-acadtermenrlpolicyrulelog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 595ae353964bd64c5ab9ba349fa7897d4433e87a41d1a7bb224d17723872005d
products:
  - Education
---

# AcadTermEnrlPolicyRuleLog

Represents the log of the policy rule calculation runs for an academic term enrollment. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicTermEnrollmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Academic Term Enrollment associated with the Academic Term Enrollment Policy Rule Log.

    This field is a relationship field.

-   **Relationship Name**: AcademicTermEnrollment
-   **Relationship Type**: Master-detail
-   **Refers To**: AcademicTermEnrollment (the master object)

### AcademicTermId

-   **Type**: reference
-   **Properties**: Filter, Group, Sort
-   **Description**: The Academic Term associated with the Academic Term Enrollment Policy Rule Log.

    This field is a relationship field.

-   **Relationship Name**: AcademicTerm
-   **Refers To**: AcademicTerm

### CalculatedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date on which the result is calculated.

### CalculatedNumericResult

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The numeric result that's calculated using the Policy Rule.

### CalculatedTextResult

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The text result that's calculated using the Policy Rule.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency associated with the Academic Term Enrollment Policy Rule Log.
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### JobIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier for the job that calculates the result.

### JobType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of job that's run using the policy rule.
-   **Possible values**:

    -   `Adhoc`
    -   `Batch`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the Academic Term Enrollment Policy Rule Log.

### PolicyRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Policy Rule expression set associated with the Academic Term Enrollment Policy Rule Log.

    This field is a relationship field.

-   **Relationship Name**: PolicyRule
-   **Refers To**: ExpressionSet

### PublishedDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date on which the result is published.

### Scope

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the scope of the Academic Term Enrollment Policy Rule Log.
-   **Possible values**:

    -   `HoldsAndBlock`—Holds and Block
    -   `RegistrationTimeline`—Registration Timeline
    -   `TermGpa`—Term GPA

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the result is calculated or published.
-   **Possible values**:

    -   `Calculated`
    -   `Published`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AcadTermEnrlPolicyRuleLogHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

