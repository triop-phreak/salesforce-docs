---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51a6aae079a5a1fb38f9c56b2a5cc97a5c42e82195be3c4fa15f599f07a9be94
title: Credit Memo Line Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-creditmemolinetaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-creditmemolinetaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 641073242bfdfa8f23dc4242658859816cd81dd4b97dd41f647a4d4fd00f9136
products:
  - Data 360
---
# Credit Memo Line Tax DMO

## Object Properties

**Object API Name:** `ssot__CreditMemoLineTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BillingAddressText](#billingaddresstext)
- [CalculationStatus](#calculationstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreditMemoLine](#creditmemoline)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LegalEntityAccountingPeriodId](#legalentityaccountingperiodid)
- [LegalEntityId](#legalentityid)
- [ReferenceObject](#referenceobject)
- [ReferenceObjectId](#referenceobjectid)
- [ReferenceTaxDocumentNumber](#referencetaxdocumentnumber)
- [ReferenceTaxEffectiveDate](#referencetaxeffectivedate)
- [ShippingAddressText](#shippingaddresstext)
- [StartDate](#startdate)
- [TaxAmount](#taxamount)
- [TaxCode](#taxcode)
- [TaxDocumentNumber](#taxdocumentnumber)
- [TaxEffectiveDate](#taxeffectivedate)
- [TaxName](#taxname)
- [TaxRatePercent](#taxratepercent)
- [TaxTransactionNumber](#taxtransactionnumber)
- [TaxTreatmentId](#taxtreatmentid)

### BillingAddressText

- **Field API Name:** `ssot__BillingAddressText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the billing address text.

### CalculationStatus

- **Field API Name:** `ssot__CalculationStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the calculation status.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreditMemoLine

- **Field API Name:** `ssot__CreditMemoLine__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo line.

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

### ReferenceObject

- **Field API Name:** `ssot__ReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Reference to a related object associated with this record.

### ReferenceObjectId

- **Field API Name:** `ssot__ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReferenceTaxDocumentNumber

- **Field API Name:** `ssot__ReferenceTaxDocumentNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reference tax document number.

### ReferenceTaxEffectiveDate

- **Field API Name:** `ssot__ReferenceTaxEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the reference tax effective date in the YYYY-MM-DD format.

### ShippingAddressText

- **Field API Name:** `ssot__ShippingAddressText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the shipping address text.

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

### TaxName

- **Field API Name:** `ssot__TaxName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax name.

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
