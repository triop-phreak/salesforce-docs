---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6e660deee5febe4d6ad640c855134367581605153aa2cf46185ff49ffa5df7c
title: Referral
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/case-management/standard-objects/sforce-api-objects-referral.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-referral.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7681dd95cd0ee4daa378ce8d833eeab22c58d3ea75430ed2e04612ccf8fdf7f7
products:
  - Public Sector
---

# Referral

Represents the information on client referrals in an organization. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AuthorizationStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the authorization status of the referral for the associated provider. Available in API version 61.0 and later.
- **Possible values**:

  - `Authorized`
  - `In Review`
  - `Rejected`
  - `Submitted`

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case associated with the referral.

  This field is a relationship field.

- **Relationship Name**: Case
- **Relationship Type**: Lookup
- **Refers To**: Case

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category of referral.

### ClientEmail

- **Type**: email
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The email address of the referred client.

### ClientId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account associated with the referred client.

  This field is a relationship field.

- **Relationship Name**: Client
- **Relationship Type**: Lookup
- **Refers To**: Account

### ClientLanguage

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: The languages that the referred client speaks.
- **Possible values**:

  - `Arabic`
  - `Chinese`
  - `Dutch`
  - `English`
  - `French`
  - `German`
  - `Hindi`
  - `Portuguese`
  - `Russian`
  - `Spanish`

### ClientName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the referred client.

### ClientPhone

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The phone number of the referred client.

### Comments

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Additional details about the referral.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the referral.

### IsSelfReferred

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the referral is made by the client.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (\<parmname\>LastReferencedDate\</parmname\>) but not viewed it.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the referral.

### OutboundSourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The source of an outbound referral.

  This field is a polymorphic relationship field.

- **Relationship Name**: OutboundSource
- **Relationship Type**: Lookup
- **Refers To**: Benefit Assignment, Case, Referral

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### Priority

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates the priority of the referral.
- **Possible values**:

  - `Critical`
  - `High`
  - `Low`
  - `Medium`

### ProgramId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The program that's associated with the referral.

  This field is a relationship field.

- **Relationship Name**: Program
- **Relationship Type**: Lookup
- **Refers To**: Program

### ProviderEmail

- **Type**: email
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The email address of the person or the organization that the client is being referred to.

### ProviderFacilityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The practitioner or provider facility associated with the referral.

  Available in API version 59.0 and later.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProviderFacility
- **Relationship Type**: Lookup
- **Refers To**: CareProviderFacilitySpecialty, HealthcarePractitionerFacility

### ProviderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account or contact associated with the person or the organization that the client is being referred to.

  This field is a polymorphic relationship field.

- **Relationship Name**: Provider
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact, HealthcareProvider

### ProviderName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the person or the organization that the client is being referred to.

### ProviderOrg

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The organization that the client is being referred to.

### ProviderPhone

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The phone number of the person or the organization that the client is being referred to.

### RecordTypeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: This field is a relationship field.
- **Relationship Name**: RecordType
- **Relationship Type**: Lookup
- **Refers To**: RecordType

### ReferralDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date on which the referral is received.

### ReferralType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies whether the referral is inbound or outbound.
- **Possible values**:

  - `INBOUND`—Inbound
  - `OUTBOUND`—Outbound

### ReferrerEmail

- **Type**: email
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The email address of the person or the organization that referred the client.

### ReferrerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account or contact associated with the person or the organization that referred the client.

  This field is a polymorphic relationship field.

- **Relationship Name**: Referrer
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact

### ReferrerName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the person or the organization that referred the client.

### ReferrerOrg

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The organization that referred the client.

### ReferrerPhone

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The phone number of the person or the organization that referred the client.

### Result

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The outcome of the referral.

### ResultCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the category of the referral result.
- **Possible values**:

  - `Approved`
  - `Client Declined Services`
  - `Pending`
  - `Referred Elsewhere`
  - `Rejected`

### Source

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The source of the referral.
- **Possible values**:

  - `Application`
  - `Email`
  - `Message`
  - `Other`
  - `Phone`
  - `Social Media`
  - `Walk-In`

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the referral.
- **Possible values**:

  - `Approved`
  - `Enrolled`
  - `In Review`
  - `New`
  - `Rejected`

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The title of the referral.

### UsageType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the usage of the referral.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ReferralFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ReferralHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ReferralOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [ReferralShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
