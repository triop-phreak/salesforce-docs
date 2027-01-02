---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b43d3fda6aa5203a9572e0eec3dd074fa669cc1ff2a8abfd1e66504359bdf0a0
title: Billing Schedule Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-billingschedulegroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-billingschedulegroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acc2940f4525713e8cfab35dd8bcacf96b5815f47b4e367d2df5685631f3e5b6
products:
  - Data 360
---
# Billing Schedule Group DMO

## Object Properties

**Object API Name:** `ssot__BillingScheduleGroup__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BillDayOfMonth](#billdayofmonth)
- [BillingAccountId](#billingaccountid)
- [BillingAddressText](#billingaddresstext)
- [BillingMethod](#billingmethod)
- [BillingResumptionDate](#billingresumptiondate)
- [BillingScheduleGroupBillingType](#billingschedulegroupbillingtype)
- [BillingStartMonth](#billingstartmonth)
- [BillingSuspensionDate](#billingsuspensiondate)
- [BillingTermNumber](#billingtermnumber)
- [BillingTermUnit](#billingtermunit)
- [BillingTreatmentId](#billingtreatmentid)
- [BillToContactId](#billtocontactid)
- [BindingInstanceObject](#bindinginstanceobject)
- [BindingInstanceObjectId](#bindinginstanceobjectid)
- [CancellationDate](#cancellationdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ControllerText](#controllertext)
- [CurrencyIsoCode](#currencyisocode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveNextBillingDate](#effectivenextbillingdate)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LegalEntityId](#legalentityid)
- [Name](#name)
- [NextBillingOverrideDate](#nextbillingoverridedate)
- [PaymentTermId](#paymenttermid)
- [PeriodBoundaryText](#periodboundarytext)
- [ProductId](#productid)
- [ProrationPolicyId](#prorationpolicyid)
- [ShippingAddressText](#shippingaddresstext)
- [StartDate](#startdate)
- [TaxTreatmentId](#taxtreatmentid)
- [TotalBilledAmount](#totalbilledamount)
- [TotalPendingAmount](#totalpendingamount)
- [UnitOfMeasureId](#unitofmeasureid)

### BillDayOfMonth

- **Field API Name:** `ssot__BillDayOfMonth__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the bill day of month. Do not include currency symbols or commas.

### BillingAccountId

- **Field API Name:** `ssot__BillingAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillingAddressText

- **Field API Name:** `ssot__BillingAddressText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing address text.

### BillingMethod

- **Field API Name:** `ssot__BillingMethod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing method.

### BillingResumptionDate

- **Field API Name:** `ssot__BillingResumptionDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the billing resumption date in the YYYY-MM-DD format.

### BillingScheduleGroupBillingType

- **Field API Name:** `ssot__BillingScheduleGroupBillingType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing schedule group billing type.

### BillingStartMonth

- **Field API Name:** `ssot__BillingStartMonth__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing start month.

### BillingSuspensionDate

- **Field API Name:** `ssot__BillingSuspensionDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the billing suspension date in the YYYY-MM-DD format.

### BillingTermNumber

- **Field API Name:** `ssot__BillingTermNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the billing term number. Do not include currency symbols or commas.

### BillingTermUnit

- **Field API Name:** `ssot__BillingTermUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing term unit.

### BillingTreatmentId

- **Field API Name:** `ssot__BillingTreatmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillToContactId

- **Field API Name:** `ssot__BillToContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BindingInstanceObject

- **Field API Name:** `ssot__BindingInstanceObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the binding instance object.

### BindingInstanceObjectId

- **Field API Name:** `ssot__BindingInstanceObjectId__c`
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

### ControllerText

- **Field API Name:** `ssot__ControllerText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the controller text.

### CurrencyIsoCode

- **Field API Name:** `ssot__CurrencyIsoCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the currency iso code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveNextBillingDate

- **Field API Name:** `ssot__EffectiveNextBillingDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective next billing date in the YYYY-MM-DD format.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LegalEntityId

- **Field API Name:** `ssot__LegalEntityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** Name of the billing schedule group.

### NextBillingOverrideDate

- **Field API Name:** `ssot__NextBillingOverrideDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the next billing override date in the YYYY-MM-DD format.

### PaymentTermId

- **Field API Name:** `ssot__PaymentTermId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PeriodBoundaryText

- **Field API Name:** `ssot__PeriodBoundaryText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the period boundary text.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProrationPolicyId

- **Field API Name:** `ssot__ProrationPolicyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShippingAddressText

- **Field API Name:** `ssot__ShippingAddressText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping address text.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.

### TaxTreatmentId

- **Field API Name:** `ssot__TaxTreatmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalBilledAmount

- **Field API Name:** `ssot__TotalBilledAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total billed amount. Do not include currency symbols or commas.

### TotalPendingAmount

- **Field API Name:** `ssot__TotalPendingAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total pending amount. Do not include currency symbols or commas.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
