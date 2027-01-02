---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6797163e8869c8d55a89edcf41566a76e49e52aab22579a87ad767d19a5212d
title: PreliminaryApplicationRef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/grantmaking-dev/guides/object-ref/sforce-api-objects-preliminaryapplicationref.md
canonical_url: https://developer.salesforce.com/docs/industries/grantmaking-dev/guide/sforce-api-objects-preliminaryapplicationref.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eb891a01f179b944e838f7db9bab1cf1282bec0e6cc63d9f4bb421faba83299
products:
  - Nonprofit
---

# PreliminaryApplicationRef

Represents the saved applications and pre-screening forms. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Grantmaking license is enabled, Grantmaking is enabled, and the Manage Application system permission is assigned to users.

## Fields

### ApplicantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the applicant for the application.

  This field is a relationship field.

- **Relationship Name**: Applicant
- **Relationship Type**: Lookup
- **Refers To**: Contact

### ApplicationCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category of the application

### ApplicationName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Name of the preliminary application.

### ApplicationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Type of application.
- **Possible values**:

  - `BusinessLicenseApplication`—Business License Application
  - `BusinessPrescreening`—License Requirement Assessment
  - `IndividualApplication`—Individual Application

### BusinessAccountNameId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the account related to the application.

  This field is a relationship field.

- **Relationship Name**: BusinessAccountName
- **Relationship Type**: Lookup
- **Refers To**: Account

### IsSubmitted

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the application was submitted.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the preliminary application.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner who owns the record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### SavedApplicationUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Relative path of the saved application.

### SubmissionDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the application was submitted.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [PreliminaryApplicationRefFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [PreliminaryApplicationRefHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PreliminaryApplicationRefOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [PreliminaryApplicationRefShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
