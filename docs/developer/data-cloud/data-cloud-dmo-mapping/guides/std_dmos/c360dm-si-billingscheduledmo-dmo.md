---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d87dd3db6f50eb38d8b9778742f122bf78aac0a0e718cf0482d8daf4bfb794f1
title: Billing Schedule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-billingscheduledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-billingscheduledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af1a74f870516107a70ab00b1599d519bff325a024aa99444a0da4c941a8e3cd
products:
  - Data 360
---
# Billing Schedule DMO

## Object Properties

**Object API Name:** `ssot__BillingSchedule__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BillDayOfMonth](#billdayofmonth)
- [BilledAmount](#billedamount)
- [BilledThroughPeriodDate](#billedthroughperioddate)
- [BillingMethod](#billingmethod)
- [BillingMilestonePlanId](#billingmilestoneplanid)
- [BillingPeriodAmount](#billingperiodamount)
- [BillingScheduleBillingType](#billingschedulebillingtype)
- [BillingScheduleCategory](#billingschedulecategory)
- [BillingScheduleEndDate](#billingscheduleenddate)
- [BillingScheduleGroupId](#billingschedulegroupid)
- [BillingScheduleStartDate](#billingschedulestartdate)
- [BillingScheduleStatus](#billingschedulestatus)
- [BillingScheduleType](#billingscheduletype)
- [BillingTermNumber](#billingtermnumber)
- [BillingTermUnit](#billingtermunit)
- [BillingTreatmentItemId](#billingtreatmentitemid)
- [BillToAccountId](#billtoaccountid)
- [CancellationDate](#cancellationdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrencyIsoCode](#currencyisocode)
- [CustomInvoiceGroupKey](#custominvoicegroupkey)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalReferenceItemText](#externalreferenceitemtext)
- [ExternalReferenceText](#externalreferencetext)
- [GroupingKeyText](#groupingkeytext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceGroupTypeText](#invoicegrouptypetext)
- [KQ_Id](#kq_id)
- [LineAmount](#lineamount)
- [Name](#name)
- [NextBillingDate](#nextbillingdate)
- [NextChargeFromDate](#nextchargefromdate)
- [OriginalBillingScheduleId](#originalbillingscheduleid)
- [PendingAmount](#pendingamount)
- [Quantity](#quantity)
- [ReferenceItemObject](#referenceitemobject)
- [ReferenceItemObjectId](#referenceitemobjectid)
- [ReferenceObject](#referenceobject)
- [ReferenceObjectId](#referenceobjectid)
- [TaxTreatmentId](#taxtreatmentid)
- [TotalAmount](#totalamount)
- [UnitOfMeasureId](#unitofmeasureid)
- [UnitPriceNumber](#unitpricenumber)

### BillDayOfMonth

- **Field API Name:** `ssot__BillDayOfMonth__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the bill day of month. Do not include currency symbols or commas.

### BilledAmount

- **Field API Name:** `ssot__BilledAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the billed amount. Do not include currency symbols or commas.

### BilledThroughPeriodDate

- **Field API Name:** `ssot__BilledThroughPeriodDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the billed through period date in the YYYY-MM-DD format.

### BillingMethod

- **Field API Name:** `ssot__BillingMethod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing method.

### BillingMilestonePlanId

- **Field API Name:** `ssot__BillingMilestonePlanId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillingPeriodAmount

- **Field API Name:** `ssot__BillingPeriodAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the billing period amount. Do not include currency symbols or commas.

### BillingScheduleBillingType

- **Field API Name:** `ssot__BillingScheduleBillingType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing schedule billing type.

### BillingScheduleCategory

- **Field API Name:** `ssot__BillingScheduleCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing schedule category.

### BillingScheduleEndDate

- **Field API Name:** `ssot__BillingScheduleEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the billing schedule end date in the YYYY-MM-DD format.

### BillingScheduleGroupId

- **Field API Name:** `ssot__BillingScheduleGroupId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillingScheduleStartDate

- **Field API Name:** `ssot__BillingScheduleStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the billing schedule start date in the YYYY-MM-DD format.

### BillingScheduleStatus

- **Field API Name:** `ssot__BillingScheduleStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing schedule status.

### BillingScheduleType

- **Field API Name:** `ssot__BillingScheduleType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing schedule type.

### BillingTermNumber

- **Field API Name:** `ssot__BillingTermNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the billing term number. Do not include currency symbols or commas.

### BillingTermUnit

- **Field API Name:** `ssot__BillingTermUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing term unit.

### BillingTreatmentItemId

- **Field API Name:** `ssot__BillingTreatmentItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillToAccountId

- **Field API Name:** `ssot__BillToAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CancellationDate

- **Field API Name:** `ssot__CancellationDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the cancellation date in the YYYY-MM-DD format.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrencyIsoCode

- **Field API Name:** `ssot__CurrencyIsoCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the currency iso code.

### CustomInvoiceGroupKey

- **Field API Name:** `ssot__CustomInvoiceGroupKey__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the custom invoice group key.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalReferenceItemText

- **Field API Name:** `ssot__ExternalReferenceItemText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external reference item text.

### ExternalReferenceText

- **Field API Name:** `ssot__ExternalReferenceText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external reference text.

### GroupingKeyText

- **Field API Name:** `ssot__GroupingKeyText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the grouping key text.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvoiceGroupTypeText

- **Field API Name:** `ssot__InvoiceGroupTypeText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice group type text.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LineAmount

- **Field API Name:** `ssot__LineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount for an individual line item in the record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### NextBillingDate

- **Field API Name:** `ssot__NextBillingDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the next billing date in the YYYY-MM-DD format.

### NextChargeFromDate

- **Field API Name:** `ssot__NextChargeFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the next charge from date in the YYYY-MM-DD format.

### OriginalBillingScheduleId

- **Field API Name:** `ssot__OriginalBillingScheduleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PendingAmount

- **Field API Name:** `ssot__PendingAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the pending amount. Do not include currency symbols or commas.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### ReferenceItemObject

- **Field API Name:** `ssot__ReferenceItemObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reference item object.

### ReferenceItemObjectId

- **Field API Name:** `ssot__ReferenceItemObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReferenceObject

- **Field API Name:** `ssot__ReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Reference to a related object associated with this record.

### ReferenceObjectId

- **Field API Name:** `ssot__ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TaxTreatmentId

- **Field API Name:** `ssot__TaxTreatmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total monetary amount associated with the record.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UnitPriceNumber

- **Field API Name:** `ssot__UnitPriceNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the unit price number. Do not include currency symbols or commas.
