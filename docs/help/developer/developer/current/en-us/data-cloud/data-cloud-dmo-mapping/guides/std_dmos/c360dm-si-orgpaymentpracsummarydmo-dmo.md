---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a510686c9d7591ca1026e073ca8689edb9e631efec2206c316adc4e8b1a8f79
title: Org Payment Prac Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-orgpaymentpracsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-orgpaymentpracsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 648bba8cd6dc0473bb95d97e0a924d2bf5001622776aceab98c888ccb9094e8e
products:
  - Data 360
---
# Org Payment Prac Summary DMO

Represents the payment practice information to external parties that an organization discloses as part of ESRS G1 - Business conduct.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OrgPaymentPracSummary_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclosureReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryCd](#countrycd)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclosureReportingPeriodId](#disclosurereportingperiodid)
- [G1AvgNumberDaysPayInvoiceCt](#g1avgnumberdayspayinvoicect)
- [G1PaymentTimelineCd](#g1paymenttimelinecd)
- [G1PercentageInvoicesPct](#g1percentageinvoicespct)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclosureReportingPeriodId](#kq_disclosurereportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [OrgPaymentPracSummaryName](#orgpaymentpracsummaryname)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryCd

- **Field API Name:** `CountryCd__c`
- **Data Type:** TEXT
- **Description:** The country that the payment practice information applies to.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the organization payment practice summary.

### DisclosureReportingPeriodId

- **Field API Name:** `DisclosureReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period that the organization payment practice summary applies to.

### G1AvgNumberDaysPayInvoiceCt

- **Field API Name:** `G1AvgNumberDaysPayInvoiceCt__c`
- **Data Type:** DOUBLE
- **Description:** The average number of days to pay an invoice under standard contracts.

### G1PaymentTimelineCd

- **Field API Name:** `G1PaymentTimelineCd__c`
- **Data Type:** TEXT
- **Description:** The standard contract payment timeline.

### G1PercentageInvoicesPct

- **Field API Name:** `G1PercentageInvoicesPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of invoices.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the organization payment practice summary record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DisclosureReportingPeriodId

- **Field API Name:** `KQ_DisclosureReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisclosureReportingPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### OrgPaymentPracSummaryName

- **Field API Name:** `OrgPaymentPracSummaryName__c`
- **Data Type:** TEXT
- **Description:** The name of the organization payment practice summary record.

### SubsidiaryAccountId

- **Field API Name:** `SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account identified as the subsidiary company.
