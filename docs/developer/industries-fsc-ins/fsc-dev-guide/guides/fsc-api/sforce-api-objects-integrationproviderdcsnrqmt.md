---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06700e7e64a6c091b0502bddec0ed41d86debee2a67ef379efc6c972eebe4e36
title: IntegrationProviderDcsnRqmt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-integrationproviderdcsnrqmt.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-integrationproviderdcsnrqmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 377e75813a122ae8ae709905158a62fbcb3d6cbdd66903696cd2959cbead1569
products:
  - Financial Services
---

# IntegrationProviderDcsnRqmt

Represents a decision requirement used to create integration provider records. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IntegrationProviderDefId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The integration definition associated with the integration provider decision requirement.

  This field is a relationship field.

- **Relationship Name**: IntegrationProviderDef
- **Refers To**: IntegrationProviderDef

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
- **Description**: The name of the integration provider decision requirement record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the record owner.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### RelatedObject

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the object for which integration provider decision requirement is defined.
- **Possible values**:

  - `Applicant`
  - `ApplicationActionItem`—Application Action Item
  - `ApplicationForm`—Application Form
  - `ApplicationFormProduct`—Application Form Product
  - `ApplicationFormProductDev`—Application Form Product Deviation
  - `ApplicationFormSellerItem`—Application Form Seller Item
  - `Deviation`
  - `InformationVerification`—Information Verification
  - `PartyExpense`—Party Expense
  - `PartyFinancialAsset`—Party Financial Asset
  - `PartyFinancialLiability`—Party Financial Liability
  - `PartyIdentityVerification`—Party Identity Verification
  - `PartyIdentityVerificationStep`—Party Identity Verification Step
  - `PartyIncome`—Party Income
  - `PartyProfile`—Party Profile
  - `PartyScreeningStep`—Party Screening Step
  - `PartyScreeningSummary`—Party Screening Summary
  - `PersonEmployment`—Person Employment
  - `Product2`—Product
  - `devopsimpkg11__DRBatchQueue__c`—Vlocity Omnistudio Data Mapper Batch Queue
  - `devopsimpkg11__DRBulkData__c`—Omnistudio Data Mapper Bulk Data
  - `devopsimpkg11__DocumentTemplateSetting__mdt`—Document Template Setting
  - `devopsimpkg11__Interface_DRGeneric__c`—Vlocity Omnistudio Data Mapper Object Interface
  - `devopsimpkg11__PDFTronEncryptionKey__mdt`—PDFTron Encryption Key
  - `devopsimpkg11__TestResult__c`—Test Result
  - `devopsimpkg11__VlocityDataPack__c`—Vlocity DataPack Object
  - `devopsimpkg11__VlocityDocuSignTemplate__c`—Vlocity DocuSign Template
  - `devopsimpkg11__VlocityErrorLogEntry__c`—Vlocity Error Log Entry
  - `devopsimpkg11__VlocityScheduledJob__c`—Vlocity Scheduled Job
  - `devopsimpkg11__VlocityTrackingEntry__c`—Vlocity Tracking Entry

### RunAsUserId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user associated with the integration provider decision requirement.

  This field is a relationship field.

- **Relationship Name**: RunAsUser
- **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IntegrationProviderDcsnRqmtChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [IntegrationProviderDcsnRqmtFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [IntegrationProviderDcsnRqmtHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [IntegrationProviderDcsnRqmtOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [IntegrationProviderDcsnRqmtShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
