---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18597c8de98f470e5d44f4f28422639618029ddb356d096c6bd1b48dddc43809
title: Invoice Batch Run DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-invoicebatchrundmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-invoicebatchrundmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62b3676bffcce3a8425f896423534702d607039c0089c489f77d94a7ba4bcd4f
products:
  - Data 360
---
# Invoice Batch Run DMO

## Object Properties

**Object API Name:** `ssot__InvoiceBatchRun__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDateTime](#completiondatetime)
- [CreditApplicationStatus](#creditapplicationstatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DocGenCompletionDateTime](#docgencompletiondatetime)
- [DocGenStartDateTime](#docgenstartdatetime)
- [DocGenStatus](#docgenstatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceBatchRunRecoveryStatus](#invoicebatchrunrecoverystatus)
- [InvoiceBatchRunStatus](#invoicebatchrunstatus)
- [InvoiceDocsGeneratedNumber](#invoicedocsgeneratednumber)
- [InvoiceDocsGenFailedNumber](#invoicedocsgenfailednumber)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDateTime](#startdatetime)
- [TotalBillingSchedulesFailedNumber](#totalbillingschedulesfailednumber)
- [TotalBillSchedRecoveredNumber](#totalbillschedrecoverednumber)
- [TotalBillSchedSuccessProcessedNumber](#totalbillschedsuccessprocessednumber)
- [TotalBillSchedUnrecoveredNumber](#totalbillschedunrecoverednumber)
- [TotalDraftInvoiceAmount](#totaldraftinvoiceamount)
- [TotalDraftInvoicesNumber](#totaldraftinvoicesnumber)
- [TotalFilteredBillingSchedulesNumber](#totalfilteredbillingschedulesnumber)
- [TotalInvoicedAmount](#totalinvoicedamount)
- [TotalInvoicesCanceledNumber](#totalinvoicescancelednumber)
- [TotalInvoicesFailedNumber](#totalinvoicesfailednumber)
- [TotalInvoicesGeneratedNumber](#totalinvoicesgeneratednumber)
- [TotalInvSuccessfullyProcessedNumber](#totalinvsuccessfullyprocessednumber)
- [TotalPostedInvoicesNumber](#totalpostedinvoicesnumber)
- [TotBillSchdUpdtDurDrftToPostNumber](#totbillschdupdtdurdrfttopostnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDateTime

- **Field API Name:** `ssot__CompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the completion date time.

### CreditApplicationStatus

- **Field API Name:** `ssot__CreditApplicationStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit application status.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DocGenCompletionDateTime

- **Field API Name:** `ssot__DocGenCompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the doc gen completion date time.

### DocGenStartDateTime

- **Field API Name:** `ssot__DocGenStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the doc gen start date time.

### DocGenStatus

- **Field API Name:** `ssot__DocGenStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the doc gen status.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvoiceBatchRunRecoveryStatus

- **Field API Name:** `ssot__InvoiceBatchRunRecoveryStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice batch run recovery status.

### InvoiceBatchRunStatus

- **Field API Name:** `ssot__InvoiceBatchRunStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice batch run status.

### InvoiceDocsGeneratedNumber

- **Field API Name:** `ssot__InvoiceDocsGeneratedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the invoice docs generated number. Do not include currency symbols or commas.

### InvoiceDocsGenFailedNumber

- **Field API Name:** `ssot__InvoiceDocsGenFailedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the invoice docs gen failed number. Do not include currency symbols or commas.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### TotalBillingSchedulesFailedNumber

- **Field API Name:** `ssot__TotalBillingSchedulesFailedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total billing schedules failed number. Do not include currency symbols or commas.

### TotalBillSchedRecoveredNumber

- **Field API Name:** `ssot__TotalBillSchedRecoveredNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total bill sched recovered number. Do not include currency symbols or commas.

### TotalBillSchedSuccessProcessedNumber

- **Field API Name:** `ssot__TotalBillSchedSuccessProcessedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total bill sched success processed number. Do not include currency symbols or commas.

### TotalBillSchedUnrecoveredNumber

- **Field API Name:** `ssot__TotalBillSchedUnrecoveredNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total bill sched unrecovered number. Do not include currency symbols or commas.

### TotalDraftInvoiceAmount

- **Field API Name:** `ssot__TotalDraftInvoiceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total draft invoice amount. Do not include currency symbols or commas.

### TotalDraftInvoicesNumber

- **Field API Name:** `ssot__TotalDraftInvoicesNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total draft invoices number. Do not include currency symbols or commas.

### TotalFilteredBillingSchedulesNumber

- **Field API Name:** `ssot__TotalFilteredBillingSchedulesNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total filtered billing schedules number. Do not include currency symbols or commas.

### TotalInvoicedAmount

- **Field API Name:** `ssot__TotalInvoicedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total invoiced amount. Do not include currency symbols or commas.

### TotalInvoicesCanceledNumber

- **Field API Name:** `ssot__TotalInvoicesCanceledNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total invoices canceled number. Do not include currency symbols or commas.

### TotalInvoicesFailedNumber

- **Field API Name:** `ssot__TotalInvoicesFailedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total invoices failed number. Do not include currency symbols or commas.

### TotalInvoicesGeneratedNumber

- **Field API Name:** `ssot__TotalInvoicesGeneratedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total invoices generated number. Do not include currency symbols or commas.

### TotalInvSuccessfullyProcessedNumber

- **Field API Name:** `ssot__TotalInvSuccessfullyProcessedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total inv successfully processed number. Do not include currency symbols or commas.

### TotalPostedInvoicesNumber

- **Field API Name:** `ssot__TotalPostedInvoicesNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total posted invoices number. Do not include currency symbols or commas.

### TotBillSchdUpdtDurDrftToPostNumber

- **Field API Name:** `ssot__TotBillSchdUpdtDurDrftToPostNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot bill schd updt dur drft to post number. Do not include currency symbols or commas.
