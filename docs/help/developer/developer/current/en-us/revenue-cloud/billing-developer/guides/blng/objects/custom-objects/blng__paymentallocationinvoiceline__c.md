---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: effb5aac5e9bb11d0ed2d870f8a025dab37ebd345e67614c50b46ff7da95b84f
title: blng__PaymentAllocationInvoiceLine__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__paymentallocationinvoiceline__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__paymentallocationinvoiceline__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf8bd6ba5c1f833910b79fd7736d600eeaff26f15600fa298b5a398c37c826df
products:
  - Salesforce Billing
---

# blng__PaymentAllocationInvoiceLine__c

Represents the allocation of a payment to a specific invoice line. This object helps in tracking how payments are distributed across different invoice lines.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the payment allocation invoice line when multiple currencies are enabled.

### `Name`

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Required. The name of the payment allocation invoice line. A name is a unique value that helps in identifying the specific allocation record.

### `blng__Amount__c`

**Type:** currency

**Properties:** Create, Filter, Sort, Update

**Description:** Required. The amount of money allocated to the invoice line. This field specifies the portion of the payment applied to a specific invoice line.

### `blng__BillingFinanceBook__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The finance book associated with the billing. This field helps in categorizing and managing financial records according to different finance books.

This field is a relationship field.

**Relationship Name:** blng__BillingFinanceBook__r

**Refers To:** blng__FinanceBook__c

### `blng__BillingFinancePeriod__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The financial period during which the billing occurs. This field is used for financial reporting and tracking purposes.

This field is a relationship field.

**Relationship Name:** blng__BillingFinancePeriod__r

**Refers To:** blng__FinancePeriod__c

### `blng__ImpactAmount__c`

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** The amount that impacts the financial records due to the payment allocation. This field is used to understand the financial effect of the payment allocation.

This field is a calculated field.

### `blng__InvoiceLine__c`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The specific invoice line to which the payment is allocated. This field links the payment allocation to the corresponding invoice line item.

This field is a relationship field.

**Relationship Name:** blng__InvoiceLine__r

**Relationship Type:** Master-detail

**Refers To:** blng__InvoiceLine__c (the master object)

### `blng__LegalEntity__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity associated with the payment allocation. This field helps in identifying the legal entity responsible for the transaction.

This field is a relationship field.

**Relationship Name:** blng__LegalEntity__r

**Refers To:** blng__LegalEntity__c

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional notes or comments related to the payment allocation.

### `blng__Payment__c`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The payment record associated with the allocation.

This field is a relationship field.

**Relationship Name:** blng__Payment__r

**Relationship Type:** Master-detail

**Refers To:** blng__Payment__c (the detail object)

### `blng__Type__c`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of payment allocation.

Valid values are:

-   `Allocation`
-   `Unallocation`

### `blng__Unallocated__c`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. The amount of the payment that remains unallocated. This field indicates how much of the payment is still available to be applied to other invoice lines. The default value is `false`.

