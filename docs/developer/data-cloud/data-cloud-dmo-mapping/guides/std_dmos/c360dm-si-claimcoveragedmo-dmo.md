---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae2ea9de72ca6b1d880895349894adff8a1909ae310953f09bd8ad11e976b9d2
title: Claim Coverage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimcoveragedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimcoveragedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2434bb6819f2ba8773679e6a036f9d06c6c6ab66ab8f7a18e6188677427e7a6
products:
  - Data 360
---
# Claim Coverage DMO

## Object Properties

**Object API Name:** `ssot__ClaimCoverage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InsurancePolicyCoverageId** has a FOREIGNKEY relationship with the [Insurance Policy Coverage DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicycoveragedmo-dmo.md) `Id` field.
- **InsurancePolicyParticipantId** has a FOREIGNKEY relationship with the [Insurance Policy Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyparticipantdmo-dmo.md) `Id` field.
- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **ClaimItemId** has a FOREIGNKEY relationship with the [Claim Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimitemdmo-dmo.md) `Id` field.
- **ClaimParticipantId** has a FOREIGNKEY relationship with the [Claim Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimparticipantdmo-dmo.md) `Id` field.
- **InsurancePolicyAssetId** has a FOREIGNKEY relationship with the [Insurance Policy Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicyassetdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimCoverageStatus](#claimcoveragestatus)
- [ClaimId](#claimid)
- [ClaimItemId](#claimitemid)
- [ClaimParticipantId](#claimparticipantid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpenseReserveAmount](#expensereserveamount)
- [Id](#id)
- [InsurancePolicyAssetId](#insurancepolicyassetid)
- [InsurancePolicyCoverageId](#insurancepolicycoverageid)
- [InsurancePolicyParticipantId](#insurancepolicyparticipantid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClaimId](#kq_claimid)
- [KQ_ClaimItemId](#kq_claimitemid)
- [KQ_ClaimParticipantId](#kq_claimparticipantid)
- [KQ_Id](#kq_id)
- [KQ_InsurancePolicyAssetId](#kq_insurancepolicyassetid)
- [KQ_InsurancePolicyCoverageId](#kq_insurancepolicycoverageid)
- [KQ_InsurancePolicyParticipantId](#kq_insurancepolicyparticipantid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProductId](#kq_productid)
- [LossReserveAmount](#lossreserveamount)
- [Name](#name)
- [OwnerId](#ownerid)
- [ProductId](#productid)
- [TotalAdjustedAmount](#totaladjustedamount)
- [TotalClaimedAmount](#totalclaimedamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimCoverageStatus

- **Field API Name:** `ssot__ClaimCoverageStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a claim coverage. For example, Closed, Denied, Open.

### ClaimId

- **Field API Name:** `ssot__ClaimId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent claim.

### ClaimItemId

- **Field API Name:** `ssot__ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related claim item.

### ClaimParticipantId

- **Field API Name:** `ssot__ClaimParticipantId__c`
- **Data Type:** TEXT
- **Description:** Refernce to the related claim participant.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the coverage for the claim.

### ExpenseReserveAmount

- **Field API Name:** `ssot__ExpenseReserveAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of expense reserve held for this claim coverage.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClaimCoverage record. Maximum size is 15 characters.

### InsurancePolicyAssetId

- **Field API Name:** `ssot__InsurancePolicyAssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Insurance Policy Asset.

### InsurancePolicyCoverageId

- **Field API Name:** `ssot__InsurancePolicyCoverageId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Insurance Policy Coverage.

### InsurancePolicyParticipantId

- **Field API Name:** `ssot__InsurancePolicyParticipantId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Insurance Policy Participant.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_ClaimItemId

- **Field API Name:** `KQ_ClaimItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimItemId

### KQ_ClaimParticipantId

- **Field API Name:** `KQ_ClaimParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimParticipantId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InsurancePolicyAssetId

- **Field API Name:** `KQ_InsurancePolicyAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyAssetId

### KQ_InsurancePolicyCoverageId

- **Field API Name:** `KQ_InsurancePolicyCoverageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyCoverageId

### KQ_InsurancePolicyParticipantId

- **Field API Name:** `KQ_InsurancePolicyParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InsurancePolicyParticipantId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### LossReserveAmount

- **Field API Name:** `ssot__LossReserveAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of loss reserve held for a claim coverage.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the claim coverage.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ClaimCoverage's owner.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The ID of the product associated with the claim coverage.

### TotalAdjustedAmount

- **Field API Name:** `TotalAdjustedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount that is adjusted in a claim.

### TotalClaimedAmount

- **Field API Name:** `TotalClaimedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount being claimed.
