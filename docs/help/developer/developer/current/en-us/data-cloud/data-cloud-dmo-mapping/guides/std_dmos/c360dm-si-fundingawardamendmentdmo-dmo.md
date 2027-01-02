---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bffe9a68f5a61eae77ab698a50412ff3cd80672fb3d249930773f28e961930e6
title: Funding Award Amendment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fundingawardamendmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawardamendmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4d184a8f4fb71fc35f32b7664d51ffe029fc6f4f17958fa2428eb5ad341bc03
products:
  - Data 360
---
# Funding Award Amendment DMO

## Object Properties

**Object API Name:** `ssot__FundingAwardAmendment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FundingAwardId** has a FOREIGNKEY relationship with the [Funding Award DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fundingawarddmo-dmo.md) `Id` field.
- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.


## Fields

- [AdjustedAwardAmount](#adjustedawardamount)
- [AdjustedEndDateTime](#adjustedenddatetime)
- [ApprovalStatus](#approvalstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractId](#contractid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FundingAmendmentStatus](#fundingamendmentstatus)
- [FundingAmendmentType](#fundingamendmenttype)
- [FundingAwardId](#fundingawardid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSubmitted](#issubmitted)
- [KQ_ContractId](#kq_contractid)
- [KQ_FundingAwardId](#kq_fundingawardid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProposedAwardAmount](#proposedawardamount)
- [ProposedEndDateTime](#proposedenddatetime)

### AdjustedAwardAmount

- **Field API Name:** `ssot__AdjustedAwardAmount__c`
- **Data Type:** DOUBLE
- **Description:** The actual amount that's approved for adjustment in the funding award amount.

### AdjustedEndDateTime

- **Field API Name:** `ssot__AdjustedEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The actual date of adjustment to the end date of the funding award.

### ApprovalStatus

- **Field API Name:** `ssot__ApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** The approval status of the requested adjustment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractId

- **Field API Name:** `ssot__ContractId__c`
- **Data Type:** TEXT
- **Description:** The amended contract related to this funding award amendment.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FundingAmendmentStatus

- **Field API Name:** `ssot__FundingAmendmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the adjustment request.

### FundingAmendmentType

- **Field API Name:** `ssot__FundingAmendmentType__c`
- **Data Type:** TEXT
- **Description:** The type of adjustment.

### FundingAwardId

- **Field API Name:** `ssot__FundingAwardId__c`
- **Data Type:** TEXT
- **Description:** The funding award that's associated with the contract that's adjusted.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FundingAwardAmendment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSubmitted

- **Field API Name:** `ssot__IsSubmitted__c`
- **Data Type:** TEXT
- **Description:** Whether the amendment to the funding award was submitted (true) or not (false).

### KQ_ContractId

- **Field API Name:** `KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractId

### KQ_FundingAwardId

- **Field API Name:** `KQ_FundingAwardId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FundingAwardId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of amendment for the funding award.

### ProposedAwardAmount

- **Field API Name:** `ssot__ProposedAwardAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of adjustment requested in the award amount.

### ProposedEndDateTime

- **Field API Name:** `ssot__ProposedEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The requested change to the End Date of the funding award.
