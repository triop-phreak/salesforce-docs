---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 667961d6741da57d5e3d826a5f22020d7958ab6e071f89baf6e7f0479150e805
title: InfoAuthorizationRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-infoauthorizationrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-infoauthorizationrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf1b834afd5940a55469e5acb1417ac82b922b9203a2083328e52a43359eac3c
products:
  - Financial Services
---

# InfoAuthorizationRequest

Tracks a request for authorization on a Data Use Purpose. For example, consent request to share the documents required to open a financial account and share loan rate lock disclosure to the external customer. This object is available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CommunicationType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The medium of which this request was sent.
- **Default value**: `Paper`
- **Possible values**:

  - `Email`
  - `Mail`
  - `Paper`
  - `Phone`
  - `Web`

### ConsenterId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The external (communities) account who is consenting to this request.

  This is a polymorphic relationship field.

- **Relationship Name**: Consenter
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact, User

### DataUsePurposeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Reference to the purpose of this request.

  This is a relationship field.

- **Relationship Name**: DataUsePurpose
- **Relationship Type**: Lookup
- **Refers To**: DataUsePurpose

### ExpirationDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The expiration date of this request.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Locale

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The locale of the request (used to find Auth Form Texts that match the locale).

### MultipartyInfoAuthRequestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the related multiparty info authorization request record.

  This is a relationship field.

- **Relationship Name**: MultipartyInfoAuthRequest
- **Relationship Type**: Lookup
- **Refers To**: MultipartyInfoAuthRequest

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the info authorization request record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the relationship record.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### PertainsToId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The person to whom this request pertains.

  This is a polymorphic relationship field.

- **Relationship Name**: PertainsTo
- **Relationship Type**: Lookup
- **Refers To**: Account, Applicant, Contact, User

### RequestedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date time that this request was sent.

### RequesterId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The party that initiated the request.

  This is a polymorphic relationship field.

- **Relationship Name**: Requester
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact, User

### ResponseStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The consentee's response to this request.
- **Default value**: `New`
- **Possible values**:

  - `New`
  - `Rejected`
  - `Seen`
  - `Signed`

### SourceRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The record from which this consent request is created.

  This is a polymorphic relationship field.

- **Relationship Name**: SourceRecord
- **Relationship Type**: Lookup
- **Refers To**: Account, Applicant, ApplicationForm, ApplicationFormProduct, BusinessMilestone, Campaign, Case, Claim, ClaimItem, Contact, Contract, DocumentChecklistItem, FinServ\_\_AccountAccountRelation\_\_c, FinServ\_\_Alert\_\_c, FinServ\_\_AssetsAndLiabilities\_\_c, FinServ\_\_B2CLeadCompanyNameConfig\_\_c, FinServ\_\_BillingStatement\_\_c, FinServ\_\_Card\_\_c, FinServ\_\_ChargesAndFees\_\_c, FinServ\_\_ContactContactRelation\_\_c, FinServ\_\_Education\_\_c, FinServ\_\_Employment\_\_c, FinServ\_\_FinancialAccountRole\_\_c, FinServ\_\_FinancialAccountTransaction\_\_c, FinServ\_\_FinancialAccount\_\_c, FinServ\_\_FinancialGoal\_\_c, FinServ\_\_FinancialHolding\_\_c, FinServ\_\_IdentificationDocument\_\_c, FinServ\_\_IndustriesAppConfig\_\_c, FinServ\_\_IndustriesSettings\_\_c, FinServ\_\_LifeEvent\_\_c, FinServ\_\_NextLastInteractionSettings\_\_c, FinServ\_\_PolicyPaymentMethod\_\_c, FinServ\_\_ReciprocalRole\_\_c, FinServ\_\_Record_Rollup_Configuration\_\_c, FinServ\_\_Revenue\_\_c, FinServ\_\_RollupByLookupConfig\_\_c, FinServ\_\_RollupByLookupFilterCriteria\_\_c, FinServ\_\_Securities\_\_c, FinServ\_\_UsePersonAccount\_\_c, FinServ\_\_WealthAppConfig\_\_c, FinServ\_\_individualExcludedFields\_\_c, InsurancePolicyCoverage, Lead, Opportunity, OpportunityLineItem, Order, OrderItem, PersonLifeEvent, Quote, QuoteLineItem, ResidentialLoanApplication, Task

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InfoAuthorizationRequestChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [InfoAuthorizationRequestFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InfoAuthorizationRequestHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [InfoAuthorizationRequestShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
