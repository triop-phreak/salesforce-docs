---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9c90d3b5c03287f2067d9b18b5d85b9158cb63547993622c747e3e94ce32549
title: blng__InvoicePlan__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__invoiceplan__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__invoiceplan__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd86b2afcd6478fd19421cd631a36a974b063a08a2376dc63b4621b2df8b0ace
products:
  - Salesforce Billing
---

# blng__InvoicePlan__c

Provides billing schedules with customizable billing frequencies. The invoice plan allows for non-standard billing intervals, skipping traditional monthly or quarterly cycles. For instance, the first payment occurs ten days after the sale, with the second payment two months later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with invoice plan when multiple currencies are enabled.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp of when the current user had last accessed the invoice plan, or a record or list view related to the invoice plan.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when a user last viewed this record, a record related to this record, or a list view. If this value is null, it's possible the user accessed this record or list view (`LastReferencedDate`) but didn't view it.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the invoice plan.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The user who owns the invoice plan record. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### `blng__Active__c`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the invoice plan is active ( `true`) or not ( `false`). The default value is `true`.

### `blng__BillingScheduleCreation__c`

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Billing schedules use predetermined dates to define when and how Salesforce Billing invoices an order product. An invoice plan can be created with `BillingScheduleCreation` set to `Order Product Activation` or `Manual`. When `BillingScheduleCreation` is set to `Order Product Activation`, billing schedules and billing transactions are generated automatically. Valid values are:

-   `Manual`
-   `Order Product Activation`

