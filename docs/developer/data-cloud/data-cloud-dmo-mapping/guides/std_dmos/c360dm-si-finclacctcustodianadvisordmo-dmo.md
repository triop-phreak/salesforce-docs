---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbd4882dfdae7b751aeaa0f9671c5482dd1cd31384cb79317ed30a7edb72b0ac
title: Financial Account Custodian Advisor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-finclacctcustodianadvisordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-finclacctcustodianadvisordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 171bbc510f7854e00a3455475cb10737e393b16e9f7461a1a9fe78faeeb819c6
products:
  - Data 360
---
# Financial Account Custodian Advisor DMO

Represents the association between a Financial Account and the advisor who is handling the account for a financial custodian.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FinancialAccountCustodianAdvisor_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **FinancialCustodianAdvisorId** has a FOREIGNKEY relationship with the [Financial Custodian Advisor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialcustodianadvisordmo-dmo.md) `Id` field.


## Fields

- [AdvisorCode](#advisorcode)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialAccountId](#financialaccountid)
- [FinancialCustodianAdvisorId](#financialcustodianadvisorid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialAccountId](#kq_financialaccountid)
- [KQ_FinancialCustodianAdvisorId](#kq_financialcustodianadvisorid)
- [KQ_Id](#kq_id)

### AdvisorCode

- **Field API Name:** `AdvisorCode__c`
- **Data Type:** TEXT
- **Description:** The advisor code of the financial advisor given by the custodian.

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

### FinancialAccountId

- **Field API Name:** `FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** The financial account associated with the advisor.

### FinancialCustodianAdvisorId

- **Field API Name:** `FinancialCustodianAdvisorId__c`
- **Data Type:** TEXT
- **Description:** The advisor code of the financial advisor.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the financial account custodian advisor.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialAccountId

- **Field API Name:** `KQ_FinancialAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountId

### KQ_FinancialCustodianAdvisorId

- **Field API Name:** `KQ_FinancialCustodianAdvisorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialCustodianAdvisorId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
