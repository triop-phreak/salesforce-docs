---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faab2ec06921300a4c31d43f946889d55de2c36cf6b7f16de1e6b5454643a91e
title: Invoice Line Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-invoicelinetaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-invoicelinetaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93c2d8d19572521e50a1cd427780aa2d57b3af815859b620385e30c8e0814219
products:
  - Data 360
---
# Invoice Line Tax DMO

## Object Properties

**Object API Name:** `ssot__InvoiceLineTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BillingAddressId](#billingaddressid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConvertedNegAmount](#convertednegamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceLineId](#invoicelineid)
- [InvoiceTaxTransactionNumber](#invoicetaxtransactionnumber)
- [KQ_Id](#kq_id)
- [LegalEntityAccountingPeriodId](#legalentityaccountingperiodid)
- [LegalEntityId](#legalentityid)
- [ShippingAddressId](#shippingaddressid)
- [StartDate](#startdate)
- [TaxAmount](#taxamount)
- [TaxCode](#taxcode)
- [TaxDocumentNumber](#taxdocumentnumber)
- [TaxEffectiveDate](#taxeffectivedate)
- [TaxExemptAmount](#taxexemptamount)
- [TaxName](#taxname)
- [TaxProcessingStatus](#taxprocessingstatus)
- [TaxRatePercent](#taxratepercent)
- [TaxTransactionNumber](#taxtransactionnumber)
- [TaxTreatmentId](#taxtreatmentid)

### BillingAddressId

- **Field API Name:** `ssot__BillingAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConvertedNegAmount

- **Field API Name:** `ssot__ConvertedNegAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the converted neg amount. Do not include currency symbols or commas.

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
- **Description:** Description of this record.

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

### InvoiceLineId

- **Field API Name:** `ssot__InvoiceLineId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvoiceTaxTransactionNumber

- **Field API Name:** `ssot__InvoiceTaxTransactionNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice tax transaction number.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LegalEntityAccountingPeriodId

- **Field API Name:** `ssot__LegalEntityAccountingPeriodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LegalEntityId

- **Field API Name:** `ssot__LegalEntityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShippingAddressId

- **Field API Name:** `ssot__ShippingAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.

### TaxAmount

- **Field API Name:** `ssot__TaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount of tax applied to the record.

### TaxCode

- **Field API Name:** `ssot__TaxCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax code.

### TaxDocumentNumber

- **Field API Name:** `ssot__TaxDocumentNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax document number.

### TaxEffectiveDate

- **Field API Name:** `ssot__TaxEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the tax effective date in the YYYY-MM-DD format.

### TaxExemptAmount

- **Field API Name:** `ssot__TaxExemptAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tax exempt amount. Do not include currency symbols or commas.

### TaxName

- **Field API Name:** `ssot__TaxName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax name.

### TaxProcessingStatus

- **Field API Name:** `ssot__TaxProcessingStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax processing status.

### TaxRatePercent

- **Field API Name:** `ssot__TaxRatePercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tax rate percent. Do not include currency symbols or commas.

### TaxTransactionNumber

- **Field API Name:** `ssot__TaxTransactionNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax transaction number.

### TaxTreatmentId

- **Field API Name:** `ssot__TaxTreatmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
