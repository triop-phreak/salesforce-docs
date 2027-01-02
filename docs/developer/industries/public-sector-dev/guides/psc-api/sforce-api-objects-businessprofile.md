---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cdae8f516dfbfd905c6db139e9d4075cb590e3b6118167b3fea3f555a388f94
title: BusinessProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-businessprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-businessprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9835c153929a04fcc81a08c71ed683cfba98b2ae158dcb841e037a293ff4c7f0
products:
  - Public Sector
---

# BusinessProfile

Represents details about the business on the license or permit application. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, , `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the account associated with this business profile.

### BusinessOperatingName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update, idLookup
-   **Description**: Name that the business operates with.

### BusinessStructure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Business structure as mentioned in the business license application.
-   **Possible values**:

    -   `Corporation`
    -   `LLC`
    -   `Partnership`
    -   `Sole Proprietorship`

### BusinessTaxIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID issued to the business by the taxation authority.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the business profile.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [BusinessProfileHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

- [BusinessProfileFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

