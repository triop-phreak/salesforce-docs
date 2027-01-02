---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a485367f67171fe50ad372335dc61490c4f7ba3da78165cb058a3049806c09d
title: Competitor Invoice DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-competitorinvoicedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competitorinvoicedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1db7e655020b8b6ab41b1f0d5ae76af943b39fa1b0630dc2db0cf3a291a9fb53
products:
  - Data 360
---
# Competitor Invoice DMO

Stores extracted invoice header, customer, billing, pricing, discount, service, and provenance data from a customer-uploaded competitor invoice for competitive insights.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__CompetitorInvoiceDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProspectId** has a FOREIGNKEY relationship with the [Prospect DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prospectdmo-dmo.md) `Id` field.
- **ServiceAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.


## Fields

- [AutopayDiscountAmt](#autopaydiscountamt)
- [BillingAccountNumber](#billingaccountnumber)
- [BillingFrequency](#billingfrequency)
- [BillingPeriodEndDate](#billingperiodenddate)
- [BillingPeriodStartDate](#billingperiodstartdate)
- [BundleCompositionDescription](#bundlecompositiondescription)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractEndDate](#contractenddate)
- [CustomerEmailAddress](#customeremailaddress)
- [CustomerName](#customername)
- [CustomerPhoneNumber](#customerphonenumber)
- [CustomerRoleType](#customerroletype)
- [DataAllowanceText](#dataallowancetext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DueAmt](#dueamt)
- [EquipmentChargeAmt](#equipmentchargeamt)
- [ExtractionConfidencePercent](#extractionconfidencepercent)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceDate](#invoicedate)
- [InvoiceNumber](#invoicenumber)
- [InvoiceStatus](#invoicestatus)
- [KQ_Id](#kq_id)
- [KQ_ProspectId](#kq_prospectid)
- [KQ_ServiceAddressId](#kq_serviceaddressid)
- [LastUpdateDateTime](#lastupdatedatetime)
- [LoyaltyDiscountAmt](#loyaltydiscountamt)
- [NextInvoiceDate](#nextinvoicedate)
- [PaymentDueDate](#paymentduedate)
- [PaymentMethodType](#paymentmethodtype)
- [PlanTierName](#plantiername)
- [PromoExpiryDate](#promoexpirydate)
- [PromotionalPriceAmt](#promotionalpriceamt)
- [ProspectId](#prospectid)
- [ProviderName](#providername)
- [RemainingAmt](#remainingamt)
- [RunType](#runtype)
- [ServiceAddress](#serviceaddress)
- [ServiceAddressId](#serviceaddressid)
- [SourceDocumentIdentifier](#sourcedocumentidentifier)
- [SpeedTierName](#speedtiername)
- [TaxExcludedAmt](#taxexcludedamt)
- [TaxIncludedAmt](#taxincludedamt)
- [TotalSavingsAmt](#totalsavingsamt)
- [TotalTaxAmt](#totaltaxamt)

### AutopayDiscountAmt

- **Field API Name:** `std__AutopayDiscountAmt__c`
- **Data Type:** CURRENCY
- **Description:** The discount amount for the automatic bill payments.

### BillingAccountNumber

- **Field API Name:** `std__BillingAccountNumber__c`
- **Data Type:** TEXT
- **Description:** The external competitor billing account number extracted from the bill.

### BillingFrequency

- **Field API Name:** `std__BillingFrequency__c`
- **Data Type:** TEXT
- **Description:** The billing cycle frequency, such as monthly, quarterly, or annual.

### BillingPeriodEndDate

- **Field API Name:** `std__BillingPeriodEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The last day of the invoiced billing period.

### BillingPeriodStartDate

- **Field API Name:** `std__BillingPeriodStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The first day of the invoiced billing period.

### BundleCompositionDescription

- **Field API Name:** `std__BundleCompositionDescription__c`
- **Data Type:** TEXT
- **Description:** A description of the services included in the competitor bundle.

### Category

- **Field API Name:** `std__Category__c`
- **Data Type:** TEXT
- **Description:** The classification category assigned to the competitor bill.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractEndDate

- **Field API Name:** `std__ContractEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the competitor contract.

### CustomerEmailAddress

- **Field API Name:** `std__CustomerEmailAddress__c`
- **Data Type:** TEXT
- **Description:** The customer email address entered in the upload portal for identity matching.

### CustomerName

- **Field API Name:** `std__CustomerName__c`
- **Data Type:** TEXT
- **Description:** The name of the competitor customer on the bill.

### CustomerPhoneNumber

- **Field API Name:** `std__CustomerPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** The customer phone number provided in the upload portal for identity matching.

### CustomerRoleType

- **Field API Name:** `std__CustomerRoleType__c`
- **Data Type:** TEXT
- **Description:** The role type of the customer.

### DataAllowanceText

- **Field API Name:** `std__DataAllowanceText__c`
- **Data Type:** TEXT
- **Description:** The included data allowance stated in the plan.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DueAmt

- **Field API Name:** `std__DueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total amount payable on the competitor invoice.

### EquipmentChargeAmt

- **Field API Name:** `std__EquipmentChargeAmt__c`
- **Data Type:** CURRENCY
- **Description:** The charge for devices or equipment listed on the bill.

### ExtractionConfidencePercent

- **Field API Name:** `std__ExtractionConfidencePercent__c`
- **Data Type:** PERCENT
- **Description:** The AI confidence score for the extraction quality.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** A system-generated unique competitor invoice ID.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvoiceDate

- **Field API Name:** `std__InvoiceDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which the competitor invoice was issued.

### InvoiceNumber

- **Field API Name:** `std__InvoiceNumber__c`
- **Data Type:** TEXT
- **Description:** The invoice number printed on the uploaded competitor invoice.

### InvoiceStatus

- **Field API Name:** `std__InvoiceStatus__c`
- **Data Type:** TEXT
- **Description:** The status or state reported on the competitor invoice.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ProspectId

- **Field API Name:** `std__KQ_ProspectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ServiceAddressId

- **Field API Name:** `std__KQ_ServiceAddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastUpdateDateTime

- **Field API Name:** `std__LastUpdateDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp representing the bill upload date and time.

### LoyaltyDiscountAmt

- **Field API Name:** `std__LoyaltyDiscountAmt__c`
- **Data Type:** CURRENCY
- **Description:** The loyalty discount amount applied to the competitor bill.

### NextInvoiceDate

- **Field API Name:** `std__NextInvoiceDate__c`
- **Data Type:** DATEONLY
- **Description:** The next expected invoice date printed on the competitor invoice, if available.

### PaymentDueDate

- **Field API Name:** `std__PaymentDueDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which payment for the competitor invoice is due.

### PaymentMethodType

- **Field API Name:** `std__PaymentMethodType__c`
- **Data Type:** TEXT
- **Description:** The payment method that appears on the competitor bill.

### PlanTierName

- **Field API Name:** `std__PlanTierName__c`
- **Data Type:** TEXT
- **Description:** The current competitor plan or tier name shown on the bill.

### PromoExpiryDate

- **Field API Name:** `std__PromoExpiryDate__c`
- **Data Type:** DATEONLY
- **Description:** The expiration date for the competitor promotional pricing.

### PromotionalPriceAmt

- **Field API Name:** `std__PromotionalPriceAmt__c`
- **Data Type:** CURRENCY
- **Description:** The promotional service or plan price shown on the bill.

### ProspectId

- **Field API Name:** `std__ProspectId__c`
- **Data Type:** TEXT
- **Description:** The prospect associated with the competitor invoice.

### ProviderName

- **Field API Name:** `std__ProviderName__c`
- **Data Type:** TEXT
- **Description:** The competitor provider identified in the bill header.

### RemainingAmt

- **Field API Name:** `std__RemainingAmt__c`
- **Data Type:** CURRENCY
- **Description:** The outstanding amount still payable on the competitor bill.

### RunType

- **Field API Name:** `std__RunType__c`
- **Data Type:** TEXT
- **Description:** The billing run type, derived as onCycle where applicable.

### ServiceAddress

- **Field API Name:** `std__ServiceAddress__c`
- **Data Type:** TEXT
- **Description:** The address where the competitor service is delivered.

### ServiceAddressId

- **Field API Name:** `std__ServiceAddressId__c`
- **Data Type:** TEXT
- **Description:** The address where the competitor service is delivered.

### SourceDocumentIdentifier

- **Field API Name:** `std__SourceDocumentIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the source uploaded competitor bill PDF file.

### SpeedTierName

- **Field API Name:** `std__SpeedTierName__c`
- **Data Type:** TEXT
- **Description:** The broadband or mobile speed tier stated in the plan.

### TaxExcludedAmt

- **Field API Name:** `std__TaxExcludedAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total bill amount before taxes.

### TaxIncludedAmt

- **Field API Name:** `std__TaxIncludedAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total bill amount inclusive of taxes.

### TotalSavingsAmt

- **Field API Name:** `std__TotalSavingsAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total savings amount printed on the competitor bill.

### TotalTaxAmt

- **Field API Name:** `std__TotalTaxAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total tax amount extracted from the bill or calculated as the tax-included amount minus the tax-excluded amount.
