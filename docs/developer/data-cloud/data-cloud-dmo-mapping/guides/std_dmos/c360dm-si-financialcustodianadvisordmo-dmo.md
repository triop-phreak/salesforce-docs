---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b72ae12f951bb7c29df129759d8591461d7307a96c2362be514afb18a5199d9
title: Financial Custodian Advisor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialcustodianadvisordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialcustodianadvisordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8560e7853118ca0003a6d84923021b31f4c654a7120f63fc6acc6e24e172ce5f
products:
  - Data 360
---
# Financial Custodian Advisor DMO

Represents the advisor code and other details for a specific advisor at a financial custodian.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FinancialCustodianAdvisor_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **FinancialCustodianId** has a FOREIGNKEY relationship with the [Financial Custodian DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialcustodiandmo-dmo.md) `Id` field.


## Fields

- [AdvisorCode](#advisorcode)
- [AdvisorReferenceId](#advisorreferenceid)
- [AdvisorReferenceObjectText](#advisorreferenceobjecttext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialCustodianId](#financialcustodianid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialCustodianId](#kq_financialcustodianid)
- [KQ_Id](#kq_id)
- [KQ_UserId](#kq_userid)
- [Status](#status)
- [UserId](#userid)
- [ValidFromDateTime](#validfromdatetime)
- [ValidToDateTime](#validtodatetime)

### AdvisorCode

- **Field API Name:** `AdvisorCode__c`
- **Data Type:** TEXT
- **Description:** The advisor code of the financial advisor given by the custodian.

### AdvisorReferenceId

- **Field API Name:** `AdvisorReferenceId__c`
- **Data Type:** TEXT
- **Description:** The reference to the advisor assoiciation.

### AdvisorReferenceObjectText

- **Field API Name:** `AdvisorReferenceObjectText__c`
- **Data Type:** TEXT
- **Description:** The advisor reference object.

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

### FinancialCustodianId

- **Field API Name:** `FinancialCustodianId__c`
- **Data Type:** TEXT
- **Description:** The custodian who gave the advisor code.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the financial custodian advisor.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialCustodianId

- **Field API Name:** `KQ_FinancialCustodianId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialCustodianId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_UserId

- **Field API Name:** `KQ_UserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserId

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the financial custodian advisor.

### UserId

- **Field API Name:** `UserId__c`
- **Data Type:** TEXT
- **Description:** The user working as an advisor.

### ValidFromDateTime

- **Field API Name:** `ValidFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** The effective start date when the advisor is working.

### ValidToDateTime

- **Field API Name:** `ValidToDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date when the advisor stopped working.
