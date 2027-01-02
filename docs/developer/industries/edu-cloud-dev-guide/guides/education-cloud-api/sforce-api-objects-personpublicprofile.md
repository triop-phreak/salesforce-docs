---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1e03ae127e1143d9f4553e6fdaf26c20003777ba3adaf9fabce3fbe87b28f78
title: PersonPublicProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-personpublicprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personpublicprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 747c6a0d4ee287c7c8b145504567b6faa1c55039e5d35000d0221a4619d7c332
products:
  - Education
---

# PersonPublicProfile

Represents information about a user that’s shown on their public profile. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AboutMe

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description provided by the user for their public profile.

### ContactId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The Contact associated with the Person Public Profile

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### Email

-   **Type**: email
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person's email address.

### FirstPublished

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: When this profile was first published.

### Location

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person's display location.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the user.

### PersonPublicProfilePrefSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The preferences set by the user, which determine what information to show on their public profile.

    This field is a relationship field.

-   **Relationship Name**: PersonPublicProfilePrefSet
-   **Relationship Type**: Lookup
-   **Refers To**: PersonPublicProfilePrefSet

### Phone

-   **Type**: phone
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The person's phone number.

### PrimaryCredentialName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the most recent credential.

### PrimaryCredentialType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of primary credential, such as the type of associated academic credential.
-   **Possible values**:

    -   `Associate Degree`
    -   `Bachelor's Degree`
    -   `Badge`
    -   `Certificate`
    -   `Doctoral Degree`
    -   `Master's Degree`
    -   `Secondary Diploma`

### PrimaryCredentialYear

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The year of the most recent credential based on the created date.

### Pronouns

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the preferred gender pronoun for the user.
-   **Possible values**:

    -   `He/Him`
    -   `He/They`
    -   `Not Listed`
    -   `She/Her`
    -   `She/They`
    -   `They/Them`

### UsageType

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies the type of site that the sharing settings are applied to. Possible values include Alumni and Student.
-   **Possible values**:

    -   `Alumni`
    -   `Student`

### Website

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: A website that's associated with the person.

