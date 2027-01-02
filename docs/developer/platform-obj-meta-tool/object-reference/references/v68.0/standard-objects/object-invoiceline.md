---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e45946fe6804ef8df81588ddb0c9132e54d688cd2ea9f3c6ec18fb5221706d1
title: InvoiceLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-invoiceline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 458fa34ff91449e78da07ab97e6104543bb5b4b619ad5416b6026391ca84a481
products:
  - Salesforce Platform
---
# InvoiceLine

Represents the amount that a buyer must pay for a product, service, or fee. Invoice lines are created based on the amount of an order line.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Special Access Rules
- This object is available with Order Management, Subscription Management, and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.md).

## Fields

### AdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Sum of adjustments made to the invoice line.

### AdjustmentAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Sum of adjustment amounts, including associated taxes related to the invoice line.

### AdjustmentTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Sum of tax adjustments to the invoice line.

### Balance

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The outstanding balance for an invoice line. This is equal to the invoice’s total amount with tax after deducting the payments made.

### BillingAddressId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** Lookup field to an InvoiceAddressGroup containing the billing address for the invoice line. Assign one InvoiceAddressGroup to the invoiceLine's BillingAddressID, and another InvoiceAddressGroup to the invoiceLine's ShippingAddressId.

This field is a relationship field.
- **Relationship name:** BillingAddress
- **Relationship type:** relationship
- **Refers to:** [InvoiceAddressGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceaddressgroup.html)

### BillingScheduleGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** This field is a relationship field.
- **Relationship name:** BillingScheduleGroup
- **Relationship type:** relationship
- **Refers to:** [BillingScheduleGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedulegroup.html)

### BillingScheduleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** ID of the billing schedule for the invoice line.

This field is a relationship field.
- **Relationship name:** BillingSchedule
- **Relationship type:** relationship
- **Refers to:** [BillingSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedule.html)

### ChargeAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Sum of charges made to the invoice line.

### ChargeAmountWithTax

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Amount on a charge invoice line, including tax.

### ChargeConvertedNegAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0

### ChargeTaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** Tax to be applied on a charge invoice line.

### ChargeType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 65.0

### ConvertedNegAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 56.0
- **Description:** The amount from an invoice line that is converted to credit.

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

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Description of the invoice line.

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

### GroupReferenceEntityItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Grouping field for adjustment line items.

This field is a polymorphic relationship field.
- **Relationship name:** GroupReferenceEntityItem
- **Relationship type:** polymorphic
- **Refers to:** DebitMemoLine, InsPolicyTransactionDetail, InsurancePolicyTransaction, [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html), OrderItemDetail, [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html), QuoteLineDetail, [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html), RegulatoryTrxnFeeItem

### GroupingKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 62.0

### HasMultipleItems

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 62.0
- **Description:** Indicates whether this field merges items from the same billing period.

The default value is `false`.
- **Default value:** false

### InvoiceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The invoice that contains this invoice line.

This field is a relationship field.
- **Relationship name:** Invoice
- **Relationship type:** masterdetail
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### InvoiceLineEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** For invoice lines made from a time-based service, the end date of the billing for the service.

### InvoiceLineReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### InvoiceLineStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** For invoice lines made from a time-based service, the first date of the billing for the service.

### InvoiceStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** State of the invoice line. Inherited from the invoice’s status.

### IsUsageBasedInvoiceLine

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 62.0
- **Default value:** false

### LegalEntityAccountingPeriodId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** This field is a relationship field.
- **Relationship name:** LegalEntityAccountingPeriod
- **Relationship type:** relationship
- **Refers to:** LegalEntyAccountingPeriod

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** This field is a relationship field.
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### LineAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The amount of the invoice line.

This field is a calculated field.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the invoice line.

### NetCreditsApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The total credit memo line amount applied to the invoice line. This amount is calculated by subtracting the unapplied credit memo line amount from the applied credit memo line amount.

This field is a calculated field.

### NetPaymentsApplied

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The total payment applied to the invoice line. This amount is calculated by subtracting the unapplied payment amount from the applied payment amount.

This field is a calculated field.

### OverageUnitOfMeasure

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### ParentInvoiceLineId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** ParentInvoiceLine
- **Relationship type:** relationship
- **Refers to:** [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html)

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The product that was charged or ordered to create the invoice line.

This field is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Number of units of the order product that created the invoice line.

### ReferenceEntityItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order item or adjustment item that created the invoice line.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceEntityItem
- **Relationship type:** polymorphic
- **Refers to:** DebitMemoLine, InsPolicyTransactionDetail, InsurancePolicyTransaction, [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html), [OrderItemAdjustmentLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemadjustmentlineitem.html), OrderItemDetail, [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html), QuoteLineDetail, [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html), RegulatoryTrxnFeeItem

### ReferenceEntityItemType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of transaction that created the invoice line.
- **Possible values:**
  - **DeliveryCharge** — DeliveryCharge — Charge
  - **Fee** — Fee — Charge. This value is available in API version 56.0 and later.
  - **OrderProduct** — OrderProduct — Product

### ReferenceEntityItemTypeCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of object that created the invoice line.
- **Possible values:**
  - **Charge** — Charge
  - **Product** — Product

### RelatedLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The original invoice line that was adjusted or taxed.

This field is a relationship field.
- **Relationship name:** RelatedLine
- **Relationship type:** relationship
- **Refers to:** [InvoiceLine](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceline.html)

### ShipFromAddressId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Relationship name:** ShipFromAddress
- **Relationship type:** relationship
- **Refers to:** [InvoiceAddressGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceaddressgroup.html)

### ShippingAddressId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The ID of the shipping address associated with the invoice line.

This field is a relationship field.
- **Relationship name:** ShippingAddress
- **Relationship type:** relationship
- **Refers to:** [InvoiceAddressGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceaddressgroup.html)

### TaxAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Total tax for the invoice line.

### TaxCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The code used to calculate tax rate for the invoice line.

### TaxDocumentNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** Represents the latest record in the external tax engine in which this invoice line item is included.

### TaxEffectiveDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date used to calculate the invoice line’s `TaxAmount`.

### TaxName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** User-defined name for the applied tax.

### TaxProcessingStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### TaxRate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Percentage value used for calculating tax.

### TaxTransactionNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** Represents the transaction in the external tax engine in which the taxes for the line were calculated for the invoice line.

### TaxTreatmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The tax treatment used on this invoice line.

This field is a relationship field.
- **Relationship name:** TaxTreatment
- **Relationship type:** relationship
- **Refers to:** [TaxTreatment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxtreatment.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Shows the type of transaction for the invoice line.
- **Possible values:**
  - **Adjustment** — Adjustment
  - **Charge** — Charge
  - **Tax** — Tax

### UnitOfMeasureId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** UnitOfMeasure
- **Relationship type:** relationship
- **Refers to:** [UnitOfMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-unitofmeasure.html)

### UnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Price for one unit of the item on the invoice line.

### UsageOverageQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 62.0

### UsageProductBillSchdGrpId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** UsageProductBillSchdGrp
- **Relationship type:** relationship
- **Refers to:** [BillingScheduleGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-billingschedulegroup.html)

### UsageProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 63.0
- **Relationship name:** UsageProduct
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [InvoiceLineFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [InvoiceLineHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [InvoiceLineOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [InvoiceLineShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

