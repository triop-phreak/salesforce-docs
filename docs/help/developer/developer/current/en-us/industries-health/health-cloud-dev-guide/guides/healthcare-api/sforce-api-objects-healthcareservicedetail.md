---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 823951e5db349e2685b316396cc5b4d06bea6582426fb7bcb09f6d618bf9348e
title: HealthcareServiceDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-healthcareservicedetail.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-healthcareservicedetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 204676507da05b2debc52c45f753250dac4b54e85272a2db2a352a113c6f7b1b
products:
  - Life Sciences
---

# HealthcareServiceDetail

Represents a junction object between a CareService and a CodeSetBundle. For example, this object links a healthcare service such as physical therapy to a set of related codes. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CareServiceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Required.

    The ID of the healthcare service associated with the code.

    This field is a relationship field.

-   **Relationship Name**: CareService
-   **Relationship Type**: Lookup
-   **Refers To**: CareService

### DetailCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Required.

    The ID of the code associated with the healthcare service.

    This field is a polymorphic relationship field.

-   **Relationship Name**: DetailCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSet, CodeSetBundle

### DetailType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of service detail.
-   **Default value**: `Service_Category`
-   **Possible values**:

    -   `Service_Category`
    -   `Service_Type`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and` LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of this association between a HealthcareService and a CodeSetBundle.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of the record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [HealthcareServiceDetailHistory](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [HealthcareServiceDetailOwnerSharingRule](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [HealthcareServiceDetailShare](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

