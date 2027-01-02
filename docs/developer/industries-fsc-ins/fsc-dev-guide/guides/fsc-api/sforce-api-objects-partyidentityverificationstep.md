---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4159eb047ab5a77a8fd2fc9df0e1b8918c4875f53b1c42839fa99d54fa6fc3c0
title: PartyIdentityVerificationStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-partyidentityverificationstep.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-partyidentityverificationstep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 238ca81024e19287e2bb77ad7860c36389ab16a9c982b0f521087dc20ccab3ac
products:
  - Financial Services
---

# PartyIdentityVerificationStep

Represents information about the identity verification done for a party. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IdVerificationArtifactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The artifact submitted for identity verifcation.

  This field is a relationship field.

- **Relationship Name**: IdVerificationArtifact
- **Relationship Type**: Lookup
- **Refers To**: IdentityDocument

### IntegrationProviderExecId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The integration provider execution that's associated with the party identity verification step.

  This field is a relationship field.

- **Relationship Name**: IntegrationProviderExec
- **Refers To**: IntegrationProviderExecution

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
- **Description**: The name of the party profile verification step record.

### PartyIdentityVerificationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The party identity verification record that's associated with the verification step.

  This field is a relationship field.

- **Relationship Name**: PartyIdentityVerification
- **Relationship Type**: Lookup
- **Refers To**: PartyIdentityVerification

### ReportUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The URL of the report provided by the third-party identity verification agency.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the status of the third-party identity verification.
- **Possible values**:

  - `Cancelled`
  - `Completed`
  - `In Progress`
  - `Initiated`

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the type of the third-party identity verification.
- **Possible values**:

  - `Document`
  - `Facial Biometric`
  - `Other Biometric`

### VerificationDecision

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the decision taken after the third-party identity verification is completed.
- **Possible values**:

  - `Accepted`
  - `Manual Review Required`
  - `Not Accepted`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyIdentityVerificationStepChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PartyIdentityVerificationStepFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyIdentityVerificationStepHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [PartyIdentityVerificationStepOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [PartyIdentityVerificationStepShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
