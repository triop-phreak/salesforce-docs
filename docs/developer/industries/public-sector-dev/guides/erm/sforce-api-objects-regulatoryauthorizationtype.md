---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cda84c351788b5a252d44ec0357191981d01e2e97c110452d6ca0b23faddf4b
title: RegulatoryAuthorizationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/erm/sforce-api-objects-regulatoryauthorizationtype.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-regulatoryauthorizationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a94fbccc270f467262157306321756afc6fbd500db3de41fc254d5895362909
products:
  - Public Sector
---

# RegulatoryAuthorizationType

Represents the authorization issued by the regulatory body.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationUrl

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The URL for the regulatory authorization application. Use this field to link to an external application portal or form associated with this authorization type.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing the license or permit that can be issued.

### DurationType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Duration of the service type.
-   **Possible values**:

    -   `Day`
    -   `Hour`
    -   `Month`

### IssuingDepartmentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the regulatory authority that can issue this license or permit.

### Jurisdiction

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing the geographical area or legal jurisdiction for which this license or permit is authorized.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when a user most recently viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of this license or permit type.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record.

### ProcessingDuration

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Text describing the standard amount of time it takes to process an application for this permit or license.

### RegulatoryAuthCategory (Service Category)

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category of this regulatory authorization.
-   **Possible values**:

    -   `License`
    -   `Permit`
    -   `Service Request`

### RegulatoryAuthCode (Service Code)

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service code for this regulatory authorization.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [RegulatoryAuthorizationTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object. This object is available in API version 51.0 and later.

- [RegulatoryAuthorizationTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [RegulatoryAuthorizationTypeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Share is available for the object.

