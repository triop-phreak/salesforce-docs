---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29dce47805237cffe20b318522f664607bfa62f7c3f33f51e930af2176c946a5
title: CreditMemoLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-creditmemoline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b73f4518134ce819dc1185356cbe4b43800332f5938ed7397a93857c58dbe9d
products:
  - Salesforce Platform
---

# CreditMemoLine

Represents product, service, adjustment, or tax line items that were included in a credit memo.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- This object is available with Order Management, Subscription Management, and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.md).

## Fields

### AdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Amount of this credit memo line item if its type is Adjustment.

### AdjustmentAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Sum of the adjustment amount and the adjustment tax amount. This field is available when Subscription Management is enabled.

### AdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Amount of the tax related to the adjustment amount. This field is available when Subscription Management is enabled.

### Balance

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0

### BillingAddressId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** ID of the billing address related to this credit memo line.

This field is a relationship field. This field is available when Subscription Management is enabled.
- **Relationship name:** BillingAddress
- **Relationship type:** relationship
- **Refers to:** [CreditMemoAddressGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoaddressgroup.html)

### ChargeAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Amount of this credit memo line item if its type is Charge.

### ChargeAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Sum of the adjustment amount and the adjustment tax amount. This field is available when Subscription Management is enabled.

### ChargeTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Amount of the tax related to the charge amount. This field is available when Subscription Management is enabled.

### ChargeType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### CorpCurrencyCnvChargeAmt

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CorpCurrencyCnvTotalTaxAmt

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CorporateCurrencyCvsnDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CorporateCurrencyCvsnRate

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CorporateCurrencyIsoCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0

### CreditMemoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent credit memo.

This field is a relationship field.
- **Relationship name:** CreditMemo
- **Relationship type:** masterdetail
- **Refers to:** [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the credit memo line.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** For credit memos made from a time-based service, the end date of the line item being credited.

### FuncCrcyCnvTotalTaxAmt

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FuncCurrencyCnvChargeAmt

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FunctionalCurrencyCvsnDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FunctionalCurrencyCvsnRate

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0

### FunctionalCurrencyIsoCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0

### GrossUnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 49.0

### LegalEntityAccountingPeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Relationship name:** LegalEntityAccountingPeriod
- **Relationship type:** relationship
- **Refers to:** LegalEntyAccountingPeriod

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### LineAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Amount of the credit memo line.

This field is a calculated field.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the credit memo line.

### NetCreditsApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The product or service being credited in the credit memo line.

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ReferenceEntityItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 48.0
- **Description:** The order product or invoice line corresponding to this credit memo line.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceEntityItem
- **Relationship type:** polymorphic
- **Refers to:** [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### ReferenceEntityItemType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of transaction that generated the credit memo line.
- **Possible values:**
  - **DeliveryCharge** — DeliveryCharge
  - **OrderProduct** — OrderProduct

### ReferenceEntityItemTypeCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of object that generated the credit memo line.
- **Possible values:**
  - **Charge** — Charge
  - **Product** — Product

### RelatedLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The credit memo line related to this line item.

This field is a relationship field.
- **Relationship name:** RelatedLine
- **Relationship type:** relationship
- **Refers to:** [CreditMemoLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoline.html)

### ShipFromAddressId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Relationship name:** ShipFromAddress
- **Relationship type:** relationship
- **Refers to:** [CreditMemoAddressGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoaddressgroup.html)

### ShippingAddressId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The ID of the shipping address.

This field is a relationship field. This field is available when Subscription Management is enabled.
- **Relationship name:** ShippingAddress
- **Relationship type:** relationship
- **Refers to:** [CreditMemoAddressGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoaddressgroup.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** For credit memo lines generated from a time-based service, the first date of the billing for the service.

### Status

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** State of the credit memo line. Inherited from the credit memo.

### TaxAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total tax for the credit memo.

### TaxCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The code used to calculate the tax rate for the invoice line.

### TaxDocumentNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The document number that tracks taxes calculated for this credit memo line. This field is available when Subscription Management is enabled.

### TaxEffectiveDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date used to calculate the credit memo line’s `TaxAmount`.

### TaxName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** User-defined name for applied tax.

### TaxRate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Percentage value used for calculating tax.

### TaxStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 54.0
- **Description:** Tracks whether the taxes were calculated for this credit memo line.

The default value is None. This field is available when Subscription Management is enabled.
- **Possible values:**
  - **Complete** — Complete
  - **Error** — Error
  - **None** — None

### TaxTransactionNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** Tracks the transaction number of the tax calculated for this credit memo line. This field is available when Subscription Management is enabled.

### TaxTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** The ID of the tax treatment for the credit memo line.

This field is a relationship field. This field is available when Subscription Management is enabled.
- **Relationship name:** TaxTreatment
- **Relationship type:** relationship
- **Refers to:** [TaxTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxtreatment.html)

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of transaction for the invoice line.
- **Possible values:**
  - **Adjustment** — Adjustment
  - **Charge** — Charge
  - **Tax** — Tax

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CreditMemoLineFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [CreditMemoLineHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

