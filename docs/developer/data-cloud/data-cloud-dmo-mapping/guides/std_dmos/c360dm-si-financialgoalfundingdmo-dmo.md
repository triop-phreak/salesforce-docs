---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 623edc72fa4b045aedfb4c9039cc4beedb4ae98df23320e1e66aa64c719ef223
title: Financial Goal Funding DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialgoalfundingdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialgoalfundingdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cccc60053408d27912f97e87c041956879def76363dbf87d8504d26ed5582b60
products:
  - Data 360
---
# Financial Goal Funding DMO

## Object Properties

**Object API Name:** `ssot__FinancialGoalFunding__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialGoalId](#financialgoalid)
- [FundingSourceId](#fundingsourceid)
- [FundingSourceObject](#fundingsourceobject)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)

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

### FinancialGoalId

- **Field API Name:** `ssot__FinancialGoalId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Financial Goal.

### FundingSourceId

- **Field API Name:** `ssot__FundingSourceId__c`
- **Data Type:** TEXT
- **Description:** The reference to funding source. It can be a Financial Account or asset held by a Party.

### FundingSourceObject

- **Field API Name:** `ssot__FundingSourceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the funding source object. For example, Financial Account, Party Financial Asset.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this FinancialGoalFunding record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
