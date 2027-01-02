---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cef8c94ce31cdc61ec7c2cd2e621799b7b3fa854f706b3923764ad576c4c414
title: Donor Gift Concept DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-donorgiftconceptdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-donorgiftconceptdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 489c67a786de2cd6eab17d45d846dc22c9a0b16657545d36da1039ca77410e90
products:
  - Data 360
---
# Donor Gift Concept DMO

The initial idea or proposal for a gift, including the donor's intent and preliminary purpose.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DonorGiftConcept_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **DonorId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **GiftAgreementId** has a FOREIGNKEY relationship with the [Gift Agreement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftagreementdmo-dmo.md) `Id` field.
- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConceptPriorityNumber](#conceptprioritynumber)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DonorCommitmentLikelihoodPercent](#donorcommitmentlikelihoodpercent)
- [DonorGiftConceptName](#donorgiftconceptname)
- [DonorId](#donorid)
- [DonorPriorityRankNumber](#donorpriorityranknumber)
- [EstimatedGiftValueAmt](#estimatedgiftvalueamt)
- [ExpectedEndDate](#expectedenddate)
- [ExpectedStartDate](#expectedstartdate)
- [GiftAgreementId](#giftagreementid)
- [Id](#id)
- [InstitutionPriorityRankNumber](#institutionpriorityranknumber)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactId](#kq_contactid)
- [KQ_DonorId](#kq_donorid)
- [KQ_GiftAgreementId](#kq_giftagreementid)
- [KQ_Id](#kq_id)
- [KQ_OpportunityId](#kq_opportunityid)
- [OpportunityId](#opportunityid)
- [SequenceNumber](#sequencenumber)
- [Status](#status)
- [Title](#title)
- [Type](#type)

### CaseId

- **Field API Name:** `CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the gift concept record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConceptPriorityNumber

- **Field API Name:** `ConceptPriorityNumber__c`
- **Data Type:** DOUBLE
- **Description:** The level of a proposed gift's importance to the donor or institution relative to other proposed gifts.

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** A contact for the gift concept.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the gift concept.

### DonorCommitmentLikelihoodPercent

- **Field API Name:** `DonorCommitmentLikelihoodPercent__c`
- **Data Type:** PERCENT
- **Description:** An estimate of the likelihood the donor commits to the gift concept.

### DonorGiftConceptName

- **Field API Name:** `DonorGiftConceptName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the donor gift concept.

### DonorId

- **Field API Name:** `DonorId__c`
- **Data Type:** TEXT
- **Description:** The donor associated with the gift concept.

### DonorPriorityRankNumber

- **Field API Name:** `DonorPriorityRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** The donor's rank of a gift concept among other potential gifts the donor is considering.

### EstimatedGiftValueAmt

- **Field API Name:** `EstimatedGiftValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** An estimate of a proposed gift's potential value, based on preliminary discussions with the donor.

### ExpectedEndDate

- **Field API Name:** `ExpectedEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The expected end date for formalizing the gift concept.

### ExpectedStartDate

- **Field API Name:** `ExpectedStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The expected start date for formalizing the gift concept.

### GiftAgreementId

- **Field API Name:** `GiftAgreementId__c`
- **Data Type:** TEXT
- **Description:** A gift agreement record associated with the gift concept, used to track its progression from concept to commitment.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InstitutionPriorityRankNumber

- **Field API Name:** `InstitutionPriorityRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** Your institution's rank of a gift concept's importance to its fundraising strategy.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_DonorId

- **Field API Name:** `KQ_DonorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DonorId

### KQ_GiftAgreementId

- **Field API Name:** `KQ_GiftAgreementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftAgreementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### OpportunityId

- **Field API Name:** `OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Opportunity records associated with the gift concept, used to track its progression from concept to commitment.

### SequenceNumber

- **Field API Name:** `SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** A gift concept's position in a sequence of proposals for the donor.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the gift concept. Example values include Planning, In Review, In Discussion

### Title

- **Field API Name:** `Title__c`
- **Data Type:** TEXT
- **Description:** The title of the gift concept.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of the gift concept. Example values include In Development, Major Gift Concept, Planned Gift Concept
