---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0182f75037bce000c07b7602c6a1a23b9f311dd4fa159f21e3b658ad7f8823d7
title: ApplicationFormRelatedCode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-applicationformrelatedcode.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-applicationformrelatedcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 521f59d81fdeb3e8ebfa3e7eac5650ed64f8fba2774bba083ca272266709277d
products:
  - Public Sector
---



# ApplicationFormRelatedCode

Represents a business license code that's associated with an application form. For example, a business license application form associated with a food establishment code. This object is available in API version 67.0 and later.


**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

## Fields

### ApplicationFormId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of application form associated with the application form relation code.

    This field is a relationship field.

-   **Relationship Name**: ApplicationForm
-   **Relationship Type**: Master-detail
-   **Refers To**: ApplicationForm (the master object)

### BusinessLicenseCodeSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The code that represents the application outcome associated with the application form related code.

    This field is a relationship field.

-   **Relationship Name**: BusinessLicenseCodeSet
-   **Refers To**: BusinessLicenseCodeSet

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the application form related code.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationFormRelatedCodeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [ApplicationFormRelatedCodeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ApplicationFormRelatedCodeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [ApplicationFormRelatedCodeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [ApplicationFormRelatedCodeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.
