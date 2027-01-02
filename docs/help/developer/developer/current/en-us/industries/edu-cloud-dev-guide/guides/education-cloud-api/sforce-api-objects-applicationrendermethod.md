---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fcf19480b36efd1985bbb68144d60f914f4baad502792a32879782af7c846ee
title: ApplicationRenderMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-applicationrendermethod.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationrendermethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0a398696609cd780799b0afcc81e73cdfdd428dcb9f20efcd6ebd5bc0b70af4
products:
  - Education
---

# ApplicationRenderMethod

Represents how a part of an application can be rendered. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**:
-   **Default value**: `USD`
-   **Possible values**:

    -   `GBP`—British Pound
    -   `USD`—U.S. Dollar

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the Application Render Method.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**:

### MethodName

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The name of the render method associated with the application.

### MethodRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The record ID of the method that's associated with the Application Render Method.

    This field is a polymorphic relationship field.

-   **Relationship Name**: MethodRecord
-   **Relationship Type**: Lookup
-   **Refers To**: OmniProcess, OmniUiCard

### MethodType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of method that's used to render components in the application.
-   **Possible values**:

    -   `FlexCard`
    -   `OmniScript`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the Application Render Method.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the Application Render Method.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### UsageType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the usage type of the Application Render Method.
-   **Possible values**:

    -   `RecruitmentAndAdmissions`—Recruitment and Admissions

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationRenderMethodHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ApplicationRenderMethodOwnerSharingRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [ApplicationRenderMethodShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

