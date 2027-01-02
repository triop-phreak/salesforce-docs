---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad4490212aa06ebd207ea12403e455d35decaff04fe3a79ce94bb8daff0b84f9
title: Tax Filing Payment Instrument DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxfilingpaymentinstrumentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingpaymentinstrumentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eebce688c2b39c454fdbc5982aeee9139af4bd565644de7ef7ccb9da07bb6d49
products:
  - Data 360
---
# Tax Filing Payment Instrument DMO

Junction entity allocating one or more payment instruments to a tax filing's refund or balance-due amount, supporting split refunds and split balance-due payments with per-instrument amounts and ordering.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxFilingPaymentInstrument_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxFilingId** has a FOREIGNKEY relationship with the [Tax Filing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingdmo-dmo.md) `Id` field.
- **PaymentInstrumentId** has a FOREIGNKEY relationship with the [Payment Instrument DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentinstrumentdmo-dmo.md) `Id` field.


## Fields

- [AllocatedAmt](#allocatedamt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [PaymentInstrumentId](#paymentinstrumentid)
- [TaxFilingId](#taxfilingid)

### AllocatedAmt

- **Field API Name:** `AllocatedAmt__c`
- **Data Type:** CURRENCY
- **Description:** The amount of the refund or balance due allocated to this payment instrument.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this allocation record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### PaymentInstrumentId

- **Field API Name:** `PaymentInstrumentId__c`
- **Data Type:** TEXT
- **Description:** The payment instrument allocated for this portion of the refund or balance due.

### TaxFilingId

- **Field API Name:** `TaxFilingId__c`
- **Data Type:** TEXT
- **Description:** The tax filing associated with this instrument allocation.
