---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ce4dfc5e45feee48bb1d7094480e2abb85b6c7fcc9e9a7a1f2005d20085baa1
title: PersonPublicProfilePrefSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-personpublicprofileprefset.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personpublicprofileprefset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 521fb8670e17c30ec20825099c2592251c3ea0b9e7d9806b455fbaed8facbf53
products:
  - Education
---

# PersonPublicProfilePrefSet

Represents the user’s preferences for which data is included in their directory entry, as well as if they show up at all. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CanShareEmail

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person's email address is shared (true) or not (false).
-   **Default value**: `false`

### CanShareLocation

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person's location is shared (true) or not (false).
-   **Default value**: `false`

### CanSharePersonEducation

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that person education should be shared (true) or not (false).
-   **Default value**: `false`

### CanSharePersonEmployment

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that person employment information should be shared (true) or not (false).
-   **Default value**: `false`

### CanSharePhone

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person's phone numbers are shared (true) or not (false).
-   **Default value**: `false`

### CanSharePronouns

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the person's preferred pronouns are shared (true) or not (false).
-   **Default value**: `false`

### CanShareWebsite

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that website should be shared (true) or not (false).
-   **Default value**: `false`

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Contact associated with the Person Public Profile Preference Set.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### IsProfilePublic

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the profile is public (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated string/number assigned to the Person Public Profile Preference Set.

### ProfileVisibleDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the profile was made public.

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the usage type of the sharing settings, such as Alumni or Student.
-   **Possible values**:

    -   `Alumni`
    -   `Student`

