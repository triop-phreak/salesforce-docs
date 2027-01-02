---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50d6ee80bb4f5dad796103d071ee8013fc9394479125f053c9813f8e6b90cde5
title: Invoice Line DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-invoicelinedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-invoicelinedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee4aa289bf7e966fce62929ef75cacd652d829714d5cb75d3ef15c40badfcb6
products:
  - Data 360
---
# Invoice Line DMO

## Object Properties

**Object API Name:** `ssot__InvoiceLine__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdjustmentAmount](#adjustmentamount)
- [AdjustmentTaxAmount](#adjustmenttaxamount)
- [AdjustmentWithTaxAmount](#adjustmentwithtaxamount)
- [BalanceAmount](#balanceamount)
- [BillingAddressId](#billingaddressid)
- [BillingScheduleGroupId](#billingschedulegroupid)
- [BillingScheduleId](#billingscheduleid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChargeAmount](#chargeamount)
- [ChargeConvertedNegAmount](#chargeconvertednegamount)
- [ChargeTaxAmount](#chargetaxamount)
- [ChargeWithTaxAmount](#chargewithtaxamount)
- [ConvertedNegAmount](#convertednegamount)
- [CorpCurrencyCnvChargeAmount](#corpcurrencycnvchargeamount)
- [CorporateCurrency](#corporatecurrency)
- [CorporateCurrencyCvsnDate](#corporatecurrencycvsndate)
- [CorporateCurrencyCvsnRate](#corporatecurrencycvsnrate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [GroupingKey](#groupingkey)
- [GroupReferenceEntityItem](#groupreferenceentityitem)
- [GroupReferenceEntityItemId](#groupreferenceentityitemid)
- [HasMultipleItemsText](#hasmultipleitemstext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [Invoice](#invoice)
- [InvoiceLineEndDate](#invoicelineenddate)
- [InvoiceLineReferenceText](#invoicelinereferencetext)
- [InvoiceLineStartDate](#invoicelinestartdate)
- [InvoiceLineType](#invoicelinetype)
- [IsUsageBasedInvoiceLineText](#isusagebasedinvoicelinetext)
- [KQ_Id](#kq_id)
- [LegalEntityAccountingPeriodId](#legalentityaccountingperiodid)
- [LegalEntityId](#legalentityid)
- [LineAmount](#lineamount)
- [NetCreditsAppliedAmount](#netcreditsappliedamount)
- [NetPaymentsAppliedAmount](#netpaymentsappliedamount)
- [OverageUnitOfMeasureText](#overageunitofmeasuretext)
- [ProductId](#productid)
- [ProductName](#productname)
- [Quantity](#quantity)
- [ReferenceEntityItem](#referenceentityitem)
- [ReferenceEntityItemId](#referenceentityitemid)
- [RelatedLineId](#relatedlineid)
- [ShippingAddressId](#shippingaddressid)
- [TaxAmount](#taxamount)
- [TaxTreatmentId](#taxtreatmentid)
- [TotalConvertedNegAmount](#totalconvertednegamount)
- [TotAppliedCrMemoLineAmount](#totappliedcrmemolineamount)
- [TotPymtLineInvLineAppliedAmount](#totpymtlineinvlineappliedamount)
- [TotPymtLineInvLineUappAmount](#totpymtlineinvlineuappamount)
- [TotUnappliedCrMemoLineAmount](#totunappliedcrmemolineamount)
- [UnitOfMeasureId](#unitofmeasureid)
- [UnitPriceAmount](#unitpriceamount)
- [UsageOverageQuantity](#usageoveragequantity)
- [UsageProductId](#usageproductid)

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

### BillingScheduleGroupId

- **Field API Name:** `ssot__BillingScheduleGroupId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillingScheduleId

- **Field API Name:** `ssot__BillingScheduleId__c`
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

### ChargeConvertedNegAmount

- **Field API Name:** `ssot__ChargeConvertedNegAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the charge converted neg amount. Do not include currency symbols or commas.

### ChargeTaxAmount

- **Field API Name:** `ssot__ChargeTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the charge tax amount. Do not include currency symbols or commas.

### ChargeWithTaxAmount

- **Field API Name:** `ssot__ChargeWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the charge with tax amount. Do not include currency symbols or commas.

### ConvertedNegAmount

- **Field API Name:** `ssot__ConvertedNegAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the converted neg amount. Do not include currency symbols or commas.

### CorpCurrencyCnvChargeAmount

- **Field API Name:** `ssot__CorpCurrencyCnvChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the corp currency cnv charge amount. Do not include currency symbols or commas.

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

### GroupingKey

- **Field API Name:** `ssot__GroupingKey__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the grouping key.

### GroupReferenceEntityItem

- **Field API Name:** `ssot__GroupReferenceEntityItem__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the group reference entity item.

### GroupReferenceEntityItemId

- **Field API Name:** `ssot__GroupReferenceEntityItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasMultipleItemsText

- **Field API Name:** `ssot__HasMultipleItemsText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the has multiple items text.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Invoice

- **Field API Name:** `ssot__Invoice__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice.

### InvoiceLineEndDate

- **Field API Name:** `ssot__InvoiceLineEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the invoice line end date in the YYYY-MM-DD format.

### InvoiceLineReferenceText

- **Field API Name:** `ssot__InvoiceLineReferenceText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice line reference text.

### InvoiceLineStartDate

- **Field API Name:** `ssot__InvoiceLineStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the invoice line start date in the YYYY-MM-DD format.

### InvoiceLineType

- **Field API Name:** `ssot__InvoiceLineType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice line type.

### IsUsageBasedInvoiceLineText

- **Field API Name:** `ssot__IsUsageBasedInvoiceLineText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is usage based invoice line text.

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

### LineAmount

- **Field API Name:** `ssot__LineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount for an individual line item in the record.

### NetCreditsAppliedAmount

- **Field API Name:** `ssot__NetCreditsAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Net monetary amount of credits applied to the record.

### NetPaymentsAppliedAmount

- **Field API Name:** `ssot__NetPaymentsAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net payments applied amount. Do not include currency symbols or commas.

### OverageUnitOfMeasureText

- **Field API Name:** `ssot__OverageUnitOfMeasureText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the overage unit of measure text.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductName

- **Field API Name:** `ssot__ProductName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product name.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### ReferenceEntityItem

- **Field API Name:** `ssot__ReferenceEntityItem__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reference entity item.

### ReferenceEntityItemId

- **Field API Name:** `ssot__ReferenceEntityItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedLineId

- **Field API Name:** `ssot__RelatedLineId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShippingAddressId

- **Field API Name:** `ssot__ShippingAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TaxAmount

- **Field API Name:** `ssot__TaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount of tax applied to the record.

### TaxTreatmentId

- **Field API Name:** `ssot__TaxTreatmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalConvertedNegAmount

- **Field API Name:** `ssot__TotalConvertedNegAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total converted neg amount. Do not include currency symbols or commas.

### TotAppliedCrMemoLineAmount

- **Field API Name:** `ssot__TotAppliedCrMemoLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot applied cr memo line amount. Do not include currency symbols or commas.

### TotPymtLineInvLineAppliedAmount

- **Field API Name:** `ssot__TotPymtLineInvLineAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot pymt line inv line applied amount. Do not include currency symbols or commas.

### TotPymtLineInvLineUappAmount

- **Field API Name:** `ssot__TotPymtLineInvLineUappAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot pymt line inv line uapp amount. Do not include currency symbols or commas.

### TotUnappliedCrMemoLineAmount

- **Field API Name:** `ssot__TotUnappliedCrMemoLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot unapplied cr memo line amount. Do not include currency symbols or commas.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UnitPriceAmount

- **Field API Name:** `ssot__UnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the unit price amount. Do not include currency symbols or commas.

### UsageOverageQuantity

- **Field API Name:** `ssot__UsageOverageQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### UsageProductId

- **Field API Name:** `ssot__UsageProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
