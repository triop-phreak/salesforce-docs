---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cb7e5eb7414ac73a649427377695fc0645739f53fe2f25ddb685050e4194133
title: Credit Memo DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-creditmemodmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-creditmemodmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f119db7aaa360c0a3a62fbf9830ca0b71567ef3d543ffae244bf8d401c463053
products:
  - Data 360
---
# Credit Memo DMO

## Object Properties

**Object API Name:** `ssot__CreditMemo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BalanceAmount](#balanceamount)
- [BillingAccountId](#billingaccountid)
- [BillToContact](#billtocontact)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CorpCrcyCnvTotWithTaxAmount](#corpcrcycnvtotwithtaxamount)
- [CorporateCurrency](#corporatecurrency)
- [CorporateCurrencyCvsnDate](#corporatecurrencycvsndate)
- [CorporateCurrencyCvsnRate](#corporatecurrencycvsnrate)
- [CreditDate](#creditdate)
- [CreditMemoApiType](#creditmemoapitype)
- [CreditMemoAppType](#creditmemoapptype)
- [CreditMemoCreationMode](#creditmemocreationmode)
- [CreditMemoName](#creditmemoname)
- [CreditMemoNumberText](#creditmemonumbertext)
- [CreditMemoSettlementLevel](#creditmemosettlementlevel)
- [CreditMemoSourceAction](#creditmemosourceaction)
- [CreditMemoStatus](#creditmemostatus)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveDate](#effectivedate)
- [ExternalReferenceDataSourceText](#externalreferencedatasourcetext)
- [ExternalReferenceText](#externalreferencetext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [NetCreditsAppliedAmount](#netcreditsappliedamount)
- [ReferenceObject](#referenceobject)
- [ReferenceObjectId](#referenceobjectid)
- [TaxLocaleType](#taxlocaletype)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [TotalAdjustmentTaxAmount](#totaladjustmenttaxamount)
- [TotalAdjustmentWithTaxAmount](#totaladjustmentwithtaxamount)
- [TotalAmount](#totalamount)
- [TotalChargeAmount](#totalchargeamount)
- [TotalChargeTaxAmount](#totalchargetaxamount)
- [TotalChargeWithTaxAmount](#totalchargewithtaxamount)
- [TotalCreditAppliedAmount](#totalcreditappliedamount)
- [TotalCreditUnappliedAmount](#totalcreditunappliedamount)
- [TotalTaxAmount](#totaltaxamount)
- [TotalWithTaxAmount](#totalwithtaxamount)
- [TotAppliedCrMemoLineAmount](#totappliedcrmemolineamount)
- [TotUnappliedCrMemoLineAmount](#totunappliedcrmemolineamount)

### BalanceAmount

- **Field API Name:** `ssot__BalanceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary balance amount associated with the record.

### BillingAccountId

- **Field API Name:** `ssot__BillingAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BillToContact

- **Field API Name:** `ssot__BillToContact__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the bill to contact.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CorpCrcyCnvTotWithTaxAmount

- **Field API Name:** `ssot__CorpCrcyCnvTotWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the corp crcy cnv tot with tax amount. Do not include currency symbols or commas.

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

### CreditDate

- **Field API Name:** `ssot__CreditDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the credit date in the YYYY-MM-DD format.

### CreditMemoApiType

- **Field API Name:** `ssot__CreditMemoApiType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo api type.

### CreditMemoAppType

- **Field API Name:** `ssot__CreditMemoAppType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo app type.

### CreditMemoCreationMode

- **Field API Name:** `ssot__CreditMemoCreationMode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo creation mode.

### CreditMemoName

- **Field API Name:** `ssot__CreditMemoName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo name.

### CreditMemoNumberText

- **Field API Name:** `ssot__CreditMemoNumberText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo number text.

### CreditMemoSettlementLevel

- **Field API Name:** `ssot__CreditMemoSettlementLevel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo settlement level.

### CreditMemoSourceAction

- **Field API Name:** `ssot__CreditMemoSourceAction__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo source action.

### CreditMemoStatus

- **Field API Name:** `ssot__CreditMemoStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the credit memo status.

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

### EffectiveDate

- **Field API Name:** `ssot__EffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective date in the YYYY-MM-DD format.

### ExternalReferenceDataSourceText

- **Field API Name:** `ssot__ExternalReferenceDataSourceText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external reference data source text.

### ExternalReferenceText

- **Field API Name:** `ssot__ExternalReferenceText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external reference text.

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

### NetCreditsAppliedAmount

- **Field API Name:** `ssot__NetCreditsAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Net monetary amount of credits applied to the record.

### ReferenceObject

- **Field API Name:** `ssot__ReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Reference to a related object associated with this record.

### ReferenceObjectId

- **Field API Name:** `ssot__ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TaxLocaleType

- **Field API Name:** `ssot__TaxLocaleType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tax locale type.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total adjustment amount. Do not include currency symbols or commas.

### TotalAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total adjustment tax amount. Do not include currency symbols or commas.

### TotalAdjustmentWithTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total adjustment with tax amount. Do not include currency symbols or commas.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total monetary amount associated with the record.

### TotalChargeAmount

- **Field API Name:** `ssot__TotalChargeAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total charge amount. Do not include currency symbols or commas.

### TotalChargeTaxAmount

- **Field API Name:** `ssot__TotalChargeTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total charge tax amount. Do not include currency symbols or commas.

### TotalChargeWithTaxAmount

- **Field API Name:** `ssot__TotalChargeWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total charge with tax amount. Do not include currency symbols or commas.

### TotalCreditAppliedAmount

- **Field API Name:** `ssot__TotalCreditAppliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total credit applied amount. Do not include currency symbols or commas.

### TotalCreditUnappliedAmount

- **Field API Name:** `ssot__TotalCreditUnappliedAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total credit unapplied amount. Do not include currency symbols or commas.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total tax amount. Do not include currency symbols or commas.

### TotalWithTaxAmount

- **Field API Name:** `ssot__TotalWithTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the total with tax amount. Do not include currency symbols or commas.

### TotAppliedCrMemoLineAmount

- **Field API Name:** `ssot__TotAppliedCrMemoLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot applied cr memo line amount. Do not include currency symbols or commas.

### TotUnappliedCrMemoLineAmount

- **Field API Name:** `ssot__TotUnappliedCrMemoLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot unapplied cr memo line amount. Do not include currency symbols or commas.
