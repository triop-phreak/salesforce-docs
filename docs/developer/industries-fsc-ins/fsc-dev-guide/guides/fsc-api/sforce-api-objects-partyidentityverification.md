---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b0a69cd5c7005d6866f474e5a0ffea362c3762ec8089ca37b77d4cce7f4962e
title: PartyIdentityVerification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-partyidentityverification.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-partyidentityverification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e6c16ad4cef388ef3680ad36149f388dcbbfad09afada2dffbd49d91730c520
products:
  - Financial Services
---

# PartyIdentityVerification

Represents information about the identity verification checks done for a party. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsResultOverridden

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the party identity verification result was overridden.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the party identity verification record.

### OverriddenById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The record of the user who is responsible for overriding the party identity verification result.

  This field is a relationship field.

- **Relationship Name**: OverriddenBy
- **Relationship Type**: Lookup
- **Refers To**: User

### OverriddenResult

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the overridden result for a party after the party identity verification is complete.
- **Possible values**:

  - `Accepted`
  - `On Hold`
  - `Rejected`

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the record owner.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PartyProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The party profile that's associated with the third-party identity verification.

  This field is a relationship field.

- **Relationship Name**: PartyProfile
- **Relationship Type**: Lookup
- **Refers To**: PartyProfile

### ReportUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The URL of the report provided by the third-party identity verification agency.

### RequestCompletionDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date when the party identity verification request was completed.

### Result

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the result of the party identity verification.
- **Possible values**:

  - `Accepted`
  - `On Hold`
  - `Rejected`

### ResultOverrideComment

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description about the party identity verification.

### ResultOverrideReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the reason for overriding the party identity verification request.
- **Possible values**:

  - `In Person Verification`
  - `Manual Verification`

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the party identity verification request.
- **Possible values**:

  - `Completed`
  - `In Progress`
  - `Initiated`

### ThirdPartyVerfProcIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of verification run in the third-party verification system.

### ThirdPartyVerfdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the identity verification record in the third-party identity verification system.

### ThirdPartyVerificationRunUrl

- **Type**: url
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The third-party URL to view details of the verification run on the party profile.

### VerificationRequestDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date when the party identity verification request was submitted.

### VerifiedBy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the third-party that conducted the identity verification.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyIdentityVerificationChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PartyIdentityVerificationFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyIdentityVerificationHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [PartyIdentityVerificationOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [PartyIdentityVerificationShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
