---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6039d22f12058401c2be96821b7e995f7bac71a1aa00b7985a2ffb458480e53
title: blng__BillingTreatment__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/sforce-api-objects-blng__billingtreatment__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/sforce-api-objects-blng__billingtreatment__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a2237b2855d3511def00da1d7f83888e9d5f8d03da480512e015073162125e2
products:
  - Salesforce Billing
---

# blng__BillingTreatment__c

Represents information about how Salesforce Billing records billing rule actions in your finance books and general ledgers. Use billing treatments to specify an invoice plan and cancellation invoice plan for dynamic invoice plans. You can also set up the cancellation rule for amendment orders to override the package setting for the default cancel order rule.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the billing treatment when multiple currencies are enabled.

The default value is `USD`.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp of when the current user had last accessed the billing treatment, or a record or list view related to the billing treatment.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed the billing treatment, a record related to this record, or a record or list view related to the billing treatment. If this value is null, it's possible the user accessed this record or list view (`LastReferencedDate`) but didn't view it.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the billing treatment.

### `blng__Active__c`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the billing treatment is active (`true`) or not (`false`).

The default value is `true`.

### `blng__BillingFinanceBook__c`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The finance book that has finance periods to all the invoice lines that the billing rule creates from the order product.

This field is a relationship field.

**Relationship Name:** blng__BillingFinanceBook__r

**Relationship Type:** Lookup

**Refers To:** blng__FinanceBook__c

### `blng__BillingGLRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The General Ledger (GL) rule used to determine the GL accounts for the finance transaction.

This field is a relationship field.

**Relationship Name:** blng__BillingGLRule__r

**Relationship Type:** Lookup

**Refers To:** blng__GLRule__c

### `blng__BillingLegalEntity__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity related to the billing treatment. When your billing rule evaluates an order product, Salesforce Billing applies one of the rule’s treatments if the order product and treatment have matching legal entities.

This field is a relationship field.

**Relationship Name:** blng__BillingLegalEntity__r

**Relationship Type:** Lookup

**Refers To:** blng__LegalEntity__c

### `blng__BillingRule__c`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The billing rule related to the billing treatment.

This field is a relationship field.

**Relationship Name:** blng__BillingRule__r

**Relationship Type:** Master-detail

**Refers To:** blng__BillingRule__c (the master object)

### `blng__CancellationInvoicePlan__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The cancellation invoice plan related to the billing treatment.

This field is a relationship field.

**Relationship Name:** blng__CancellationInvoicePlan__r

**Relationship Type:** Lookup

**Refers To:** blng__InvoicePlan__c

### `blng__CancellationRule__c`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The cancellation rule for amendment orders. This rule overrides the package setting for the default cancel order rule.

Valid values are:

-   `LIFO by Order Product Creation Date`
-   `Legacy`

The default value is `Legacy`.

### `blng__InvoicePlan__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The invoice plan associated with the billing treatment.

This field is a relationship field.

**Relationship Name:** blng__InvoicePlan__r

**Relationship Type:** Lookup

**Refers To:** blng__InvoicePlan__c

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details about the billing transaction.

