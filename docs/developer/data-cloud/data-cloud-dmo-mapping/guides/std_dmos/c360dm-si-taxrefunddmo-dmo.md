---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36a084c83cab91c81c02cc2658ad22f2fbdbe634fb16390d8ec34ae3437ec06a
title: Tax Refund DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxrefunddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxrefunddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a592759632dcd919974c1639a5999951a816b9c72525e119808e01138301de50
products:
  - Data 360
---
# Tax Refund DMO

A refund disbursement transaction returning overpaid tax to a taxpayer - one row per money-movement event, capturing the net and offset amounts, disbursement instrument and date, settled outcome, and append-only reissue chain. Anchored to the taxpayer's tax account and tax period.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxRefund_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxpayerTaxAccountId** has a FOREIGNKEY relationship with the [Tax Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountdmo-dmo.md) `Id` field.
- **TaxFilingId** has a FOREIGNKEY relationship with the [Tax Filing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingdmo-dmo.md) `Id` field.
- **TaxTypePeriodId** has a FOREIGNKEY relationship with the [Tax Type Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxtypeperioddmo-dmo.md) `Id` field.
- **PaymentInstrumentId** has a FOREIGNKEY relationship with the [Payment Instrument DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-paymentinstrumentdmo-dmo.md) `Id` field.
- **OriginalRefundId** has a FOREIGNKEY relationship with the [Tax Refund DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxrefunddmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisbursementDate](#disbursementdate)
- [FailureReasonText](#failurereasontext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [NetAmt](#netamt)
- [OriginalRefundId](#originalrefundid)
- [PaymentIdentifier](#paymentidentifier)
- [PaymentInstrumentId](#paymentinstrumentid)
- [ReasonCode](#reasoncode)
- [ReasonText](#reasontext)
- [Status](#status)
- [TaxFilingId](#taxfilingid)
- [TaxpayerTaxAccountId](#taxpayertaxaccountid)
- [TaxRefundName](#taxrefundname)
- [TaxTypePeriodId](#taxtypeperiodid)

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

### DisbursementDate

- **Field API Name:** `DisbursementDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the authority issued or disbursed the refund.

### FailureReasonText

- **Field API Name:** `FailureReasonText__c`
- **Data Type:** TEXT
- **Description:** The free-text explanation of why the refund failed. Populated when Status is Returned, Cancelled, or Stale Dated.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this refund transaction.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### NetAmt

- **Field API Name:** `NetAmt__c`
- **Data Type:** CURRENCY
- **Description:** The net amount disbursed to the taxpayer. In an offset case, this is the net amount the taxpayer received, not the gross approved refund.

### OriginalRefundId

- **Field API Name:** `OriginalRefundId__c`
- **Data Type:** TEXT
- **Description:** The original refund that this reissue supersedes. Populated when this refund replaces a previously returned or expired refund.

### PaymentIdentifier

- **Field API Name:** `PaymentIdentifier__c`
- **Data Type:** TEXT
- **Description:** The refund trace or issuance reference from the authority or disbursing agent.

### PaymentInstrumentId

- **Field API Name:** `PaymentInstrumentId__c`
- **Data Type:** TEXT
- **Description:** The payment instrument the refund was disbursed to (for example, bank account for direct deposit or check for paper check). This field is null if no instrument applies, such as a fully offset refund where nothing reached the taxpayer.

### ReasonCode

- **Field API Name:** `ReasonCode__c`
- **Data Type:** TEXT
- **Description:** The reason for the refund. Possible values are: Overpayment, Amended Return, Offset, Adjustment, Interest, Other.

### ReasonText

- **Field API Name:** `ReasonText__c`
- **Data Type:** TEXT
- **Description:** The free-text explanation for the refund.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The outcome status of this refund. Possible values are: Disbursed, Returned, Stale Dated, Cancelled.

### TaxFilingId

- **Field API Name:** `TaxFilingId__c`
- **Data Type:** TEXT
- **Description:** The filing this refund results from. This field is null if the refund is not yet matched to a specific filing.

### TaxpayerTaxAccountId

- **Field API Name:** `TaxpayerTaxAccountId__c`
- **Data Type:** TEXT
- **Description:** The taxpayer's tax account that received the refund.

### TaxRefundName

- **Field API Name:** `TaxRefundName__c`
- **Data Type:** TEXT
- **Description:** The display name shown in lists, lookups, and search. The format is [RefundReason] - [Amount] [Currency] - [TaxYear].

### TaxTypePeriodId

- **Field API Name:** `TaxTypePeriodId__c`
- **Data Type:** TEXT
- **Description:** The tax period or year the refund applies to.
