---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0423b471f861bb20be74dbceb92d19aac3725707b4cd45ec338a1d2cc403b51
title: CareProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-careprogram.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-careprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6614ae6d18ef8465e91de5446b513a77650b985111c10fbd050c24e0fac5123c
products:
  - Life Sciences
---

# CareProgram

Represents a set of activities, such as a patient therapy, financial assistance, education, wellness, or fitness plan, offered to participants by an employer or insurer.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActiveSiteCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of active sites for conducting the research study. This field is available in API version 64.0 and later when Site Management is enabled.

### AnnounceDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance program becomes available to users.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### BudgetAmount

-   **Type**: Currency
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Approved budget for the care program.

### CancelDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance program cancels.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### CareProgramName

-   **Type**: Text
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the care program.

### Category

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Represents the category of the care program.
-   **Possible values**:

    -   `AdvancedTherapy`
    -   `Patient Services` (This field is available with Patient Program Outcome Management permission set in API version 62.0 and later.)
    -   `ProviderEngagementCompliance`
    -   `TrialManagement` (This field is available for the Participant Management feature in API version 61.0 and later.)

### CurrentEnrolleeCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of enrollees who have joined the care program to date. This field is available for the Participant Management feature in API version 61.0 and later.

### Description

-   **Type**: Long Text Area
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A short description explaining the program.

### EndDate

-   **Type**: Date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Program termination date.

### ExtensionEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the extended provider engagement compliance cycle ends.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### EnrollmentDurationMeasureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the participant enrollment duration. This field is available in API version 64.0 and later when Site Management is enabled.

    This field is a relationship field.

-   **Relationship Name**: EnrollmentDurationMeasure
-   **Refers To**: UnitOfMeasure

### EnrollmentRate

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rate of the participant enrollment at the site. This is calculated by dividing the target enrollment count by the target enrollment duration and the number of planned sites. This field is available in API version 64.0 and later when Site Management is enabled.

### FirstSiteClosedOutDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the first site is closed out.

### FirstSiteActivatedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the first site is activated for conducting research studies. This field is available in API version 64.0 and later when Site Management is enabled.

### LastSiteActivatedDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the last site is activated for conducting research studies. This field is available in API version 64.0 and later when Site Management is enabled.

### LastSiteClosedOutDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date on which the last site is closed out. This field is available in API version 64.0 and later when Site Management is enabled.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last referenced a record related to this record.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it's possible that this record was referenced (LastReferencedDate) and not viewed.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### ModificationEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until which users can edit activities related to the provider engagement compliance program.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the provider engagement compliance program.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

    This field is a polymorphic relationship field.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ParentProgram

-   **Type**: Lookup(Care Program)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of another program that this program is a part of, if any.

### ProgramSponsor

-   **Type**: Lookup(Account)
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Name of the third-party program sponsor, if any.

### PreCycleStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the provider engagement compliance pre cycle starts.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### PreferredContactPointType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the preferred contact point type used to complete the provider engagement compliance cycle.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the system this record came from.

    This field extends the standard CareProgram object to represent a compliance program to support the post-market regulatory process.


### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the system from which the record was sourced.

### StartDate

-   **Type**: Date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Effective start date of the program.

### Status

-   **Type**: Pick list
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Status of the program.
-   **Default value**: `New`
-   **Possible values**:

    -   `Canceled`
    -   `Completed`
    -   `In Progress`
    -   `New`

### TargetEnrollmentDuration

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The duration in which the enrollment for the targeted number of participants must be completed. This field is available in API version 64.0 and later when Site Management is enabled.

### TargetEnrolleeCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The target enrollee count of the care program. This field is available for the Participant Management feature in API version 61.0 and later.

### TargetSiteCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of sites planned for conducting the research study. This field is available in API version 64.0 and later when Site Management is enabled.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareProgramChangeEvent](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 59.0)

    - : Change events are available for the object.

- [CareProgramFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareProgramHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareProgramShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

