---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20886e2c24166acd85884e7a23e6244a6e7dac46d03b9d4c1b438a449c2d64e0
title: Loan Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loanaccountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loanaccountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b25d9dbe827db0ad3461b9025dde6054cb82264aec9562d363a3b46209074ca
products:
  - Data 360
---
# Loan Account DMO

## Object Properties

**Object API Name:** `ssot__LoanAccount__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountID** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DownPaymentAmount](#downpaymentamount)
- [ExpectedCloseDate](#expectedclosedate)
- [FinancialAccountID](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialAccountID](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [LoanAmount](#loanamount)
- [LoanEndDate](#loanenddate)
- [LoanTermMonthsNumber](#loantermmonthsnumber)
- [LoanType](#loantype)
- [Name](#name)
- [PropertyType](#propertytype)
- [RepaymentPeriodMonthsNumber](#repaymentperiodmonthsnumber)
- [TotalOutstandingAmount](#totaloutstandingamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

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
- **Description:** Description of the Loan Account.

### DownPaymentAmount

- **Field API Name:** `DownPaymentAmount__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the down payment amount. Do not include currency symbols or commas.

### ExpectedCloseDate

- **Field API Name:** `ssot__ExpectedCloseDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when Loan is expected to be closed.

### FinancialAccountID

- **Field API Name:** `ssot__FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this LoanAccount record. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this LoanAccount record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialAccountID

- **Field API Name:** `KQ_FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountID

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LoanAmount

- **Field API Name:** `ssot__LoanAmount__c`
- **Data Type:** DOUBLE
- **Description:** The loan amount for the loan account.

### LoanEndDate

- **Field API Name:** `ssot__LoanEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when the Loan ends.

### LoanTermMonthsNumber

- **Field API Name:** `ssot__LoanTermMonthsNumber__c`
- **Data Type:** DOUBLE
- **Description:** Loan Term in months.

### LoanType

- **Field API Name:** `ssot__LoanType__c`
- **Data Type:** TEXT
- **Description:** Description of various types of Loan Type such as Auto Loan, Home Loan, Education Loan.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Loan Account.

### PropertyType

- **Field API Name:** `ssot__PropertyType__c`
- **Data Type:** TEXT
- **Description:** Description of various types of Property Type such as Single Family home, Town home, Leased, Owned etc.

### RepaymentPeriodMonthsNumber

- **Field API Name:** `ssot__RepaymentPeriodMonthsNumber__c`
- **Data Type:** DOUBLE
- **Description:** Repayment Period in months.

### TotalOutstandingAmount

- **Field API Name:** `TotalOutstandingAmount__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total outstanding amount. Do not include currency symbols or commas.
