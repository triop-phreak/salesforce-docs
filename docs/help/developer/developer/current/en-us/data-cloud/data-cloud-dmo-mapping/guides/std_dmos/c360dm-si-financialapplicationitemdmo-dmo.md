---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 866271eaf183adce9effe258e27fd5448ce17fbe92e536a9175f5deea62a4bad
title: Financial Application Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialapplicationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialapplicationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fe0e55bc2c4f458816ed3469b28f16b5b59bd3b043d2142e6c689e2f9ddcfa2
products:
  - Data 360
---
# Financial Application Item DMO

## Object Properties

**Object API Name:** `ssot__FinancialApplicationItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ApplicantVisibleStatus](#applicantvisiblestatus)
- [ApplicationItemId](#applicationitemid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisbursementMethod](#disbursementmethod)
- [DownPaymentAmount](#downpaymentamount)
- [HasOptedAutomaticPayment](#hasoptedautomaticpayment)
- [HasOptedElectronicStatement](#hasoptedelectronicstatement)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsATMCardRequired](#isatmcardrequired)
- [IsCheckbookRequired](#ischeckbookrequired)
- [KQ_Id](#kq_id)
- [LoanPurposeDescription](#loanpurposedescription)
- [LoantoValueRatioNumber](#loantovaluerationumber)
- [LoanType](#loantype)
- [Name](#name)
- [OwnershipType](#ownershiptype)
- [RequestedAmount](#requestedamount)
- [RequestedTermMonths](#requestedtermmonths)

### ApplicantVisibleStatus

- **Field API Name:** `ssot__ApplicantVisibleStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the application form product that's  visible to the applicant. For example,ApplicationDocument Upload, Submitted, In Review, Need More Info, Approved, Rejected, Contract Generation, Awaiting Signature, Signature Complete, Loan Booked.

### ApplicationItemId

- **Field API Name:** `ssot__ApplicationItemId__c`
- **Data Type:** TEXT
- **Description:** Reference to the application item.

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

### DisbursementMethod

- **Field API Name:** `ssot__DisbursementMethod__c`
- **Data Type:** TEXT
- **Description:** The method of disbursement for the loan amount. For example, cheque, direct deposit.

### DownPaymentAmount

- **Field API Name:** `ssot__DownPaymentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of money paid toward a loan before the start date of the loan.

### HasOptedAutomaticPayment

- **Field API Name:** `ssot__HasOptedAutomaticPayment__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the applicant opted in for automatic payments (true) or not (false).

### HasOptedElectronicStatement

- **Field API Name:** `ssot__HasOptedElectronicStatement__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the customer opted in for electronic statements (true) or not (false).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FinancialApplicationItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsATMCardRequired

- **Field API Name:** `ssot__IsATMCardRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether an ATM card is required (true) or not (false).

### IsCheckbookRequired

- **Field API Name:** `ssot__IsCheckbookRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a checkbook is required (true) or not (false) for the application form product.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LoanPurposeDescription

- **Field API Name:** `ssot__LoanPurposeDescription__c`
- **Data Type:** TEXT
- **Description:** The reason for the loan.

### LoantoValueRatioNumber

- **Field API Name:** `ssot__LoantoValueRatioNumber__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of collateral value covered by the loan amount to be financed.

### LoanType

- **Field API Name:** `ssot__LoanType__c`
- **Data Type:** TEXT
- **Description:** The type of loan being requested. For example, Personal Loan, Auto Loan, HELOC, Home Loan.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the financial application item.

### OwnershipType

- **Field API Name:** `ssot__OwnershipType__c`
- **Data Type:** TEXT
- **Description:** The type of ownership for the application form product. For example, Individual, Joint, Trust.

### RequestedAmount

- **Field API Name:** `ssot__RequestedAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount requested as part of the application.

### RequestedTermMonths

- **Field API Name:** `ssot__RequestedTermMonths__c`
- **Data Type:** DOUBLE
- **Description:** The length of the loan in months.
