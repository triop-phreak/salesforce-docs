---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe98661a5df6c86f61cf95106cdafe6b942efeb420f2f7963304f86c4902261f
title: Benefit Disbursement Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitdisbursementadjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementadjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a64b8ba61f26bd476aa05500cf439ef5e161b4e4204886c1fddd0673d37c0853
products:
  - Data 360
---
# Benefit Disbursement Adjustment DMO

## Object Properties

**Object API Name:** `ssot__BenefitDisbursementAdjustment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitAssignmentAdjustmentId** has a FOREIGNKEY relationship with the [Benefit Assignment Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentadjustmentdmo-dmo.md) `Id` field.
- **BenefitDisbursementId** has a FOREIGNKEY relationship with the [Benefit Disbursement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitdisbursementdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [AdjustmentReason](#adjustmentreason)
- [BenefitAssignmentAdjustmentId](#benefitassignmentadjustmentid)
- [BenefitDisbursementId](#benefitdisbursementid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitAssignmentAdjustmentId](#kq_benefitassignmentadjustmentid)
- [KQ_BenefitDisbursementId](#kq_benefitdisbursementid)
- [KQ_Id](#kq_id)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount that's adjusted in the benefit disbursement.

### AdjustmentReason

- **Field API Name:** `ssot__AdjustmentReason__c`
- **Data Type:** TEXT
- **Description:** The reason for the adjustment in the disbursement amount.

### BenefitAssignmentAdjustmentId

- **Field API Name:** `ssot__BenefitAssignmentAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** The benefit assignment adjustment associated with this disbursement.

### BenefitDisbursementId

- **Field API Name:** `ssot__BenefitDisbursementId__c`
- **Data Type:** TEXT
- **Description:** The name of the BenefitDisbursement to which adjustment being made.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BenefitDisbursementAdjustment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitAssignmentAdjustmentId

- **Field API Name:** `KQ_BenefitAssignmentAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitAssignmentAdjustmentId

### KQ_BenefitDisbursementId

- **Field API Name:** `KQ_BenefitDisbursementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitDisbursementId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
