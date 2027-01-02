---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2ca629fe8edbcf37a65a47a2d043d17c9e8cadc4f71b8c191d9bef70b6d12d2
title: Estmt Energy Use Job Run DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-estmtenergyusejobrundmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-estmtenergyusejobrundmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ad81238ae23ce01e706d20b0924b119eba74e891eb6ff55d4c5aa1bf21ee95e
products:
  - Data 360
---
# Estmt Energy Use Job Run DMO

Represents a job run for estimated energy use.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EstmtEnergyUseJobRun_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EstmtEnergyUseCriteriaId** has a FOREIGNKEY relationship with the [Estmt Energy Use Criteria DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-estmtenergyusecriteriadmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EstmtEnergyUseCriteriaId](#estmtenergyusecriteriaid)
- [EstmtEnergyUseJobRunName](#estmtenergyusejobrunname)
- [FailedRecordsNbr](#failedrecordsnbr)
- [FromDate](#fromdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobId](#jobid)
- [KQ_EstmtEnergyUseCriteriaId](#kq_estmtenergyusecriteriaid)
- [KQ_Id](#kq_id)
- [KQ_JobId](#kq_jobid)
- [SuccessRecordsNbr](#successrecordsnbr)
- [ToDate](#todate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EstmtEnergyUseCriteriaId

- **Field API Name:** `EstmtEnergyUseCriteriaId__c`
- **Data Type:** TEXT
- **Description:** The estimated energy use criteria that the job run uses to generate energy use records.

### EstmtEnergyUseJobRunName

- **Field API Name:** `EstmtEnergyUseJobRunName__c`
- **Data Type:** TEXT
- **Description:** The name of the estimated energy use job run record.

### FailedRecordsNbr

- **Field API Name:** `FailedRecordsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The number of records that the job run failed to create.

### FromDate

- **Field API Name:** `FromDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the period with missing energy use data.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the estimated energy use job run record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobId

- **Field API Name:** `JobId__c`
- **Data Type:** TEXT
- **Description:** The batch job used to monitor the job run and view details of the records that it created.

### KQ_EstmtEnergyUseCriteriaId

- **Field API Name:** `KQ_EstmtEnergyUseCriteriaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EstmtEnergyUseCriteriaId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobId

- **Field API Name:** `KQ_JobId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobId

### SuccessRecordsNbr

- **Field API Name:** `SuccessRecordsNbr__c`
- **Data Type:** DOUBLE
- **Description:** The number of records that the job run created successfully.

### ToDate

- **Field API Name:** `ToDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the period with missing energy use data.
