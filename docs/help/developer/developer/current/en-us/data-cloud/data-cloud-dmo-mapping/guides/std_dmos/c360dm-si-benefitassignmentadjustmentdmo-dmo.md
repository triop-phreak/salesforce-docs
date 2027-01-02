---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ade9c881d1c6777f0ba6652bdd18a836aa66c85fcd6a5202307ea248ef5d367
title: Benefit Assignment Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-benefitassignmentadjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentadjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9c09ddc864cd9426b0eda81049125d4ab698bee1acc35c4d799be283a33ce13
products:
  - Data 360
---
# Benefit Assignment Adjustment DMO

## Object Properties

**Object API Name:** `ssot__BenefitAssignmentAdjustment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BenefitAssignmentId** has a FOREIGNKEY relationship with the [Benefit Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitassignmentdmo-dmo.md) `Id` field.


## Fields

- [BenefitAsgntAdjApprovalStatus](#benefitasgntadjapprovalstatus)
- [BenefitAsgntAdjProcessingStatus](#benefitasgntadjprocessingstatus)
- [BenefitAssignmentAdjType](#benefitassignmentadjtype)
- [BenefitAssignmentId](#benefitassignmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comment](#comment)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_BenefitAssignmentId](#kq_benefitassignmentid)
- [KQ_Id](#kq_id)
- [Reason](#reason)
- [RecurringAmount](#recurringamount)
- [StartDateTime](#startdatetime)
- [TotalAdjustmentAmount](#totaladjustmentamount)

### BenefitAsgntAdjApprovalStatus

- **Field API Name:** `ssot__BenefitAsgntAdjApprovalStatus__c`
- **Data Type:** TEXT
- **Description:** The approval status of the benefit adjustment.

### BenefitAsgntAdjProcessingStatus

- **Field API Name:** `ssot__BenefitAsgntAdjProcessingStatus__c`
- **Data Type:** TEXT
- **Description:** The processing status of the benefit adjustment.

### BenefitAssignmentAdjType

- **Field API Name:** `ssot__BenefitAssignmentAdjType__c`
- **Data Type:** TEXT
- **Description:** The type of adjustment made to the benefit assignment.

### BenefitAssignmentId

- **Field API Name:** `ssot__BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The benefit assignment associated with this benefit adjustment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comment

- **Field API Name:** `ssot__Comment__c`
- **Data Type:** TEXT
- **Description:** The description about the benefit adjustment.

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
- **Description:** Required. A unique, system-generated identifier for this BenefitAssignmentAdjustment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_BenefitAssignmentId

- **Field API Name:** `KQ_BenefitAssignmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitAssignmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Reason

- **Field API Name:** `ssot__Reason__c`
- **Data Type:** TEXT
- **Description:** The reason for making an adjustment to a benefit assignment.

### RecurringAmount

- **Field API Name:** `ssot__RecurringAmount__c`
- **Data Type:** DOUBLE
- **Description:** The benefit adjustment amount that must be paid to the enrollee or the recipient at regular intervals.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date of the benefit adjustment period.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total benefit adjustment amount that must be paid to the enrollee or the recipient.
