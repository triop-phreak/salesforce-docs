---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 864705df51165fe00f970b38ba6155394605d1de8cae8ceda276da3fe1c817bb
title: MultipartyInfoAuthRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-multipartyinfoauthrequest.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-multipartyinfoauthrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 031cc5f10449eaeef1c365c5a6bf944b0ca08a9f753947f0295381b69605656d
products:
  - Financial Services
---

# MultipartyInfoAuthRequest

Tracks a request for multiple parties of authorization on a Data Use Purpose. For example, consent requests to share the required documents to open a joint financial account or share mortgage disclosures to loan applicants (borrower + co-borrower). This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AuthorizationType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The number of parties needed for consent- all parties must accept / majority parties need to consent or at least one party must consent.
- **Default value**: `All`
- **Possible values**:

  - `All`
  - `Any`
  - `HalfOrMajority`—Half or Majority
  - `Majority`

### DataUsePurposeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Reference to the purpose of this request.

  This is a relationship field.

- **Relationship Name**: DataUsePurpose
- **Relationship Type**: Lookup
- **Refers To**: DataUsePurpose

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
- **Description**: Name of the info authorization request record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the user who created the relationship record.

  This is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### ResponseStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The consentees' aggregate response to this request, based on the authorization type.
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

  This is a relationship field.

- **Relationship Name**: SourceRecord
- **Relationship Type**: Lookup
- **Refers To**: Account, BusinessMilestone, Campaign, Case, Claim, ClaimItem, Contact, Contract, DocumentChecklistItem, FinServ\_\_AccountAccountRelation\_\_c, FinServ\_\_Alert\_\_c, FinServ\_\_AssetsAndLiabilities\_\_c, FinServ\_\_B2CLeadCompanyNameConfig\_\_c, FinServ\_\_BillingStatement\_\_c, FinServ\_\_Card\_\_c, FinServ\_\_ChargesAndFees\_\_c, FinServ\_\_ContactContactRelation\_\_c, FinServ\_\_Education\_\_c, FinServ\_\_Employment\_\_c, FinServ\_\_FinancialAccountRole\_\_c, FinServ\_\_FinancialAccountTransaction\_\_c, FinServ\_\_FinancialAccount\_\_c, FinServ\_\_FinancialGoal\_\_c, FinServ\_\_FinancialHolding\_\_c, FinServ\_\_IdentificationDocument\_\_c, FinServ\_\_IndustriesAppConfig\_\_c, FinServ\_\_IndustriesSettings\_\_c, FinServ\_\_LifeEvent\_\_c, FinServ\_\_NextLastInteractionSettings\_\_c, FinServ\_\_PolicyPaymentMethod\_\_c, FinServ\_\_ReciprocalRole\_\_c, FinServ\_\_Record_Rollup_Configuration\_\_c, FinServ\_\_Revenue\_\_c, FinServ\_\_RollupByLookupConfig\_\_c, FinServ\_\_RollupByLookupFilterCriteria\_\_c, FinServ\_\_Securities\_\_c, FinServ\_\_UsePersonAccount\_\_c, FinServ\_\_WealthAppConfig\_\_c, FinServ\_\_individualExcludedFields\_\_c, InsurancePolicyCoverage, Lead, Opportunity, OpportunityLineItem, Order, OrderItem, PersonLifeEvent, Quote, QuoteLineItem, ResidentialLoanApplication, Task

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [MultipartyInfoAuthRequestChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [MultipartyInfoAuthRequestFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [MultipartyInfoAuthRequestHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [MultipartyInfoAuthRequestShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
