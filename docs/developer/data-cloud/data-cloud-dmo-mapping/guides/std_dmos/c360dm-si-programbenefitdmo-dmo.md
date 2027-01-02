---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3b2d933766b390f716a74a8315b6f4bc5f4926578ff9aa7f52748a99cd112b6
title: Program Benefit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-programbenefitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programbenefitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 529d2132966927b7d7d105a669b51eeeaa97ba58f756bcb93dd4d3f8c3550d49
products:
  - Data 360
---
# Program Benefit DMO

## Object Properties

**Object API Name:** `ssot__ProgramBenefit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **GoalDefinitionId** has a FOREIGNKEY relationship with the [Goal Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goaldefinitiondmo-dmo.md) `Id` field.
- **BenefitManagerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [BenefitManagerId](#benefitmanagerid)
- [BenefitStatus](#benefitstatus)
- [BenefitType](#benefittype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentMonthDisbursedQty](#currentmonthdisbursedqty)
- [CurrentYearAssignedQty](#currentyearassignedqty)
- [CurrentYearDisbursedQty](#currentyeardisbursedqty)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [EnrollmentCount](#enrollmentcount)
- [GoalDefinitionId](#goaldefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_BenefitManagerId](#kq_benefitmanagerid)
- [KQ_GoalDefinitionId](#kq_goaldefinitionid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ProgramId](#kq_programid)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [MaximumBenefitAmount](#maximumbenefitamount)
- [MinimumBenefitAmount](#minimumbenefitamount)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [PreviousMonthDisbursedQty](#previousmonthdisbursedqty)
- [PreviousYearAssignedQty](#previousyearassignedqty)
- [PreviousYearDisbursedQty](#previousyeardisbursedqty)
- [ProgramId](#programid)
- [StartDateTime](#startdatetime)
- [UnitOfMeasureId](#unitofmeasureid)

### BenefitManagerId

- **Field API Name:** `ssot__BenefitManagerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BenefitStatus

- **Field API Name:** `ssot__BenefitStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the benefit status.

### BenefitType

- **Field API Name:** `ssot__BenefitType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the benefit type.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentMonthDisbursedQty

- **Field API Name:** `ssot__CurrentMonthDisbursedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the current month disbursed qty. Do not include currency symbols or commas.

### CurrentYearAssignedQty

- **Field API Name:** `ssot__CurrentYearAssignedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the current year assigned qty. Do not include currency symbols or commas.

### CurrentYearDisbursedQty

- **Field API Name:** `ssot__CurrentYearDisbursedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the current year disbursed qty. Do not include currency symbols or commas.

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
- **Description:** Description of this record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end date time.

### EnrollmentCount

- **Field API Name:** `ssot__EnrollmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of enrollments for this record.

### GoalDefinitionId

- **Field API Name:** `ssot__GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is active.

### KQ_BenefitManagerId

- **Field API Name:** `KQ_BenefitManagerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitManagerId

### KQ_GoalDefinitionId

- **Field API Name:** `KQ_GoalDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GoalDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### MaximumBenefitAmount

- **Field API Name:** `ssot__MaximumBenefitAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the maximum benefit amount. Do not include currency symbols or commas.

### MinimumBenefitAmount

- **Field API Name:** `ssot__MinimumBenefitAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the minimum benefit amount. Do not include currency symbols or commas.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ProgramBenefit's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### PreviousMonthDisbursedQty

- **Field API Name:** `ssot__PreviousMonthDisbursedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the previous month disbursed qty. Do not include currency symbols or commas.

### PreviousYearAssignedQty

- **Field API Name:** `ssot__PreviousYearAssignedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the previous year assigned qty. Do not include currency symbols or commas.

### PreviousYearDisbursedQty

- **Field API Name:** `ssot__PreviousYearDisbursedQty__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the previous year disbursed qty. Do not include currency symbols or commas.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
