---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94029aeedbbea660316274b4ee9e3f60ae43ec82de8fbb39decab17b726e6e84
title: Credit Memo Line DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-creditmemolinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-creditmemolinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cba251eff75087a5694cbf8b60865dec86383121e904f3e1453084d1c557d537
products:
  - Data 360
---
# Credit Memo Line DMO

## Object Properties

**Object API Name:** `ssot__CreditMemoLine__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdjustmentAmount](#adjustmentamount)
- [AdjustmentTaxAmount](#adjustmenttaxamount)
- [AdjustmentWithTaxAmount](#adjustmentwithtaxamount)
- [BalanceAmount](#balanceamount)
- [BillingAddressId](#billingaddressid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChargeAmount](#chargeamount)
- [ChargeTaxAmount](#chargetaxamount)
- [ChargeWithTaxAmount](#chargewithtaxamount)
- [CorpCurrencyCnvChargeAmount](#corpcurrencycnvchargeamount)
- [CorpCurrencyCnvTotalTaxAmount](#corpcurrencycnvtotaltaxamount)
- [CorporateCurrency](#corporatecurrency)
- [CorporateCurrencyCvsnDate](#corporatecurrencycvsndate)
- [CorporateCurrencyCvsnRate](#corporatecurrencycvsnrate)
- [CreditMemoId](#creditmemoid)
- [CreditMemoLineStatus](#creditmemolinestatus)
- [CreditMemoLineType](#creditmemolinetype)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [GrossUnitPriceAmount](#grossunitpriceamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LegalEntity](#legalentity)
- [LegalEntityAccountingPeriodId](#legalentityaccountingperiodid)
- [LineAmount](#lineamount)
- [Name](#name)
- [NetCreditsAppliedAmount](#netcreditsappliedamount)
- [ProductId](#productid)
- [ReferenceObject](#referenceobject)
- [ReferenceObjectId](#referenceobjectid)
- [ReferenceTaxEffectiveDate](#referencetaxeffectivedate)
- [RelatedLineId](#relatedlineid)
- [ShippingAddressId](#shippingaddressid)
- [StartDate](#startdate)
- [TaxableAmount](#taxableamount)
- [TaxAmount](#taxamount)
- [TaxEffectiveDate](#taxeffectivedate)
- [TaxTreatmentId](#taxtreatmentid)
- [TotalAppliedCreditAmount](#totalappliedcreditamount)
- [TotalTaxAmount](#totaltaxamount)
- [TotalUnappliedCreditAmount](#totalunappliedcreditamount)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount of any adjustment applied to the record.

### AdjustmentTaxAmount

- **Field API Name:** `ssot__AdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the adjustment tax amount. Do not include currency symbols or commas.

### AdjustmentWithTaxAmount

- **Field API Name:** `ssot__AdjustmentWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the adjustment with tax amount. Do not include currency symbols or commas.

### BalanceAmount

- **Field API Name:** `ssot__BalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary balance amount associated with the record.

### BillingAddressId

- **Field API Name:** `ssot__BillingAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChargeAmount

- **Field API Name:** `ssot__ChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the charge amount. Do not include currency symbols or commas.

### ChargeTaxAmount

- **Field API Name:** `ssot__ChargeTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the charge tax amount. Do not include currency symbols or commas.

### ChargeWithTaxAmount

- **Field API Name:** `ssot__ChargeWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the charge with tax amount. Do not include currency symbols or commas.

### CorpCurrencyCnvChargeAmount

- **Field API Name:** `ssot__CorpCurrencyCnvChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the corp currency cnv charge amount. Do not include currency symbols or commas.

### CorpCurrencyCnvTotalTaxAmount

- **Field API Name:** `ssot__CorpCurrencyCnvTotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the corp currency cnv total tax amount. Do not include currency symbols or commas.

### CorporateCurrency

- **Field API Name:** `ssot__CorporateCurrency__c`
- **Data Type:** TEXT
- **Description:** Corporate currency used for standardized financial reporting.

### CorporateCurrencyCvsnDate

- **Field API Name:** `ssot__CorporateCurrencyCvsnDate__c`
- **Data Type:** DATEONLY
- **Description:** Date on which the corporate currency conversion rate was applied.

### CorporateCurrencyCvsnRate

- **Field API Name:** `ssot__CorporateCurrencyCvsnRate__c`
- **Data Type:** DOUBLE
- **Description:** Conversion rate used to convert the record's currency to the corporate currency.

### CreditMemoId

- **Field API Name:** `ssot__CreditMemoId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreditMemoLineStatus

- **Field API Name:** `ssot__CreditMemoLineStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo line status.

### CreditMemoLineType

- **Field API Name:** `ssot__CreditMemoLineType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo line type.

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
- **Description:** Description of this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity ended.

### GrossUnitPriceAmount

- **Field API Name:** `ssot__GrossUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the gross unit price amount. Do not include currency symbols or commas.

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

### LegalEntity

- **Field API Name:** `ssot__LegalEntity__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the legal entity.

### LegalEntityAccountingPeriodId

- **Field API Name:** `ssot__LegalEntityAccountingPeriodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LineAmount

- **Field API Name:** `ssot__LineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount for an individual line item in the record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### NetCreditsAppliedAmount

- **Field API Name:** `ssot__NetCreditsAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Net monetary amount of credits applied to the record.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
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

### ReferenceTaxEffectiveDate

- **Field API Name:** `ssot__ReferenceTaxEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the reference tax effective date in the YYYY-MM-DD format.

### RelatedLineId

- **Field API Name:** `ssot__RelatedLineId__c`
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

### TaxableAmount

- **Field API Name:** `ssot__TaxableAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the taxable amount. Do not include currency symbols or commas.

### TaxAmount

- **Field API Name:** `ssot__TaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount of tax applied to the record.

### TaxEffectiveDate

- **Field API Name:** `ssot__TaxEffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the tax effective date in the YYYY-MM-DD format.

### TaxTreatmentId

- **Field API Name:** `ssot__TaxTreatmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalAppliedCreditAmount

- **Field API Name:** `ssot__TotalAppliedCreditAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total applied credit amount. Do not include currency symbols or commas.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total tax amount. Do not include currency symbols or commas.

### TotalUnappliedCreditAmount

- **Field API Name:** `ssot__TotalUnappliedCreditAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total unapplied credit amount. Do not include currency symbols or commas.
