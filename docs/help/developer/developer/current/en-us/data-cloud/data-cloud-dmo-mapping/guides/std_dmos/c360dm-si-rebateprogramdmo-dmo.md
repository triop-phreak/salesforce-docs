---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ff1912642f756cab2563e6f3e875cc221af23b69f986d7ca666829fdcb2ecd4
title: Rebate Program DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogramdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3f798231c591411704857a7b9b6d3478d99f2239b7fab14b5872f31e941024a
products:
  - Data 360
---
# Rebate Program DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgram_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccrualCalculationDayCount](#accrualcalculationdaycount)
- [AccrualFrequencyText](#accrualfrequencytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [ExecutionType](#executiontype)
- [FrequencyText](#frequencytext)
- [GracePeriodDayCount](#graceperioddaycount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [LastModifiedDate](#lastmodifieddate)
- [OwnerId](#ownerid)
- [PayoutCalculationDayCount](#payoutcalculationdaycount)
- [ProgramName](#programname)
- [ProgramReferenceNumber](#programreferencenumber)
- [StartDate](#startdate)
- [Status](#status)
- [Type](#type)

### AccrualCalculationDayCount

- **Field API Name:** `AccrualCalculationDayCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of days from period end date. The accrual will be calculated after this date.

### AccrualFrequencyText

- **Field API Name:** `AccrualFrequencyText__c`
- **Data Type:** TEXT
- **Description:** The frequency at which rebate amounts are accrued for the program.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the rebate program

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Description for Program

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date of Rebate Program

### ExecutionType

- **Field API Name:** `ExecutionType__c`
- **Data Type:** TEXT
- **Description:** Specifies the execution platform used to calculate payout and accrual amounts.

### FrequencyText

- **Field API Name:** `FrequencyText__c`
- **Data Type:** TEXT
- **Description:** Frequency of Rebate Program (Monthly/Quarterly)

### GracePeriodDayCount

- **Field API Name:** `GracePeriodDayCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of days from end date of an instance of a payout. Transactions till this point will be considered for rebate calculation

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The user who owns the rebate program, one who has created this agreement

### PayoutCalculationDayCount

- **Field API Name:** `PayoutCalculationDayCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of days from period end date. The payment will be calculated after this date. e.g. 14 means 14 days after period end date

### ProgramName

- **Field API Name:** `ProgramName__c`
- **Data Type:** TEXT
- **Description:** Name of the Program

### ProgramReferenceNumber

- **Field API Name:** `ProgramReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** Reference number assigned to this rebate program.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date of Rebate Program

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Possible states of Rebate Program

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Indicates if the rebate program is standard or ship and debit.
