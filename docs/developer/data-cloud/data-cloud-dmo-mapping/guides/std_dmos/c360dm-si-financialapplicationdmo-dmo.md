---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd5e104adca1e194e70e2363a69666696fa885f84f6478032665f48e7f376b3c
title: Financial Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialapplicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialapplicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad74eb142ec652dd8550f5d58a81b658f458ce5e763abf7256ae08a93dbcef91
products:
  - Data 360
---
# Financial Application DMO

## Object Properties

**Object API Name:** `ssot__FinancialApplication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AppIntakeChannelType](#appintakechanneltype)
- [ApplicationId](#applicationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LeadId](#leadid)
- [Name](#name)
- [OpportunityId](#opportunityid)
- [ThirdPartyLoanProviderAccountId](#thirdpartyloanprovideraccountid)
- [TotalDebtToIncomePercent](#totaldebttoincomepercent)
- [TotalExpenseToIncomeRatioNumber](#totalexpensetoincomerationumber)
- [TotalLoanToValuePercent](#totalloantovaluepercent)

### AppIntakeChannelType

- **Field API Name:** `ssot__AppIntakeChannelType__c`
- **Data Type:** TEXT
- **Description:** Repersents the channel using which the application was submitted. For example, Customer, Partner, Assisted.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the super-type application.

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
- **Description:** Required. A unique, system-generated identifier for this FinancialApplication record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LeadId

- **Field API Name:** `ssot__LeadId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Lead.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the financial application.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated opportunity.

### ThirdPartyLoanProviderAccountId

- **Field API Name:** `ssot__ThirdPartyLoanProviderAccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated third party loan provider account.

### TotalDebtToIncomePercent

- **Field API Name:** `ssot__TotalDebtToIncomePercent__c`
- **Data Type:** DOUBLE
- **Description:** Total Debt To Income Percentage.

### TotalExpenseToIncomeRatioNumber

- **Field API Name:** `ssot__TotalExpenseToIncomeRatioNumber__c`
- **Data Type:** DOUBLE
- **Description:** Total Expense To Income Ratio.

### TotalLoanToValuePercent

- **Field API Name:** `ssot__TotalLoanToValuePercent__c`
- **Data Type:** DOUBLE
- **Description:** Total Loan To Value Percentage.
