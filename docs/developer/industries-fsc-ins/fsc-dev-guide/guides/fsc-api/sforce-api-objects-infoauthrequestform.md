---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6af0d2e3cf4564d764cd027c1c42bf1dcb75bc5a09c16aa21add3c23377dc82f
title: InfoAuthRequestForm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-infoauthrequestform.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-infoauthrequestform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4530030ff54de4cff409e2a9959f07b7c354a27de4b6889f6a21ecb8520348e
products:
  - Financial Services
---

# InfoAuthRequestForm

Tracks the individual Authorization Form Texts that belong to an Authorization Request. For example, consent on GDPR privacy policy document and consent on mortgage loan rate lock fee document. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

To grant community users access to InfoAuthRequestForm records, from Setup, go to Sharing Settings and set the Info Authorization Request object's default internal and external access to Private.

## Fields

### AuthorizationFormTextId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A link to the Authorization Form Text to which this request is related.

  This is a relationship field.

- **Relationship Name**: AuthorizationFormText
- **Relationship Type**: Lookup
- **Refers To**: AuthorizationFormText

### InfoAuthorizationRequestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The Information Authorization Request to which this record is related.

  This is a relationship field.

- **Relationship Name**: InfoAuthorizationRequest
- **Relationship Type**: Lookup
- **Refers To**: InfoAuthorizationRequest

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LatestAuthFormConsentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The most recent response from the consenter.

  This is a relationship field.

- **Relationship Name**: LatestAuthFormConsent
- **Relationship Type**: Lookup
- **Refers To**: AuthorizationFormConsent

### LatestResponseDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The time of the latest response from the consenter.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the info authorization request record.

### ResponseStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The response from the latest Authorization Form Consent related to this record.
- **Default value**: `New`
- **Possible values**:

  - `New`
  - `Rejected`
  - `Seen`
  - `Signed`
