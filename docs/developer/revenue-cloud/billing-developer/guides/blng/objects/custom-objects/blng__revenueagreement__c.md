---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22af1d7acb02f00f367251261b4950c1773d90944c5429e0e03a615d366e3030
title: blng__RevenueAgreement__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__revenueagreement__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenueagreement__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26f73d96c92d2fc69c4e50f1aa07e9e8a9beec97f743ef64c618dde1e0233887
products:
  - Salesforce Billing
---

# blng__RevenueAgreement__c

Represents the objects with a revenue schedule related list. The revenue agreement is useful for grouping revenue schedules related to the same transaction, so that you can quickly evaluate revenue amounts for that transaction.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the revenue agreement when multiple currencies are enabled.

### `Name`

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Required. The name of the revenue agreement.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. The ID of the record owner.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### `blng__Account__c`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The parent account that’s inherited from the order product.

This field is a relationship field.

**Relationship Name:** blng__Account__r

**Refers To:** Account

### `blng__Contract__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The fields that help customize your renewals and amendments.

This field is a relationship field.

**Relationship Name:** blng__Contract__r

**Refers To:** Contract

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details or comments related to the revenue agreement.

### `blng__OrderProduct__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A single revenue agreement is generated for an order product when the revenue schedule for that order product is created. Any amendment orders related to the original order product are also associated with the same revenue agreement.

This field is a relationship field.

**Relationship Name:** blng__OrderProduct__r

**Refers To:** OrderItem

### `blng__Order__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The order that a sales rep contracted to create or amend this contract record. The order is populated when it’s created and is updated only when a contract is amended.

This field is a relationship field.

**Relationship Name:** blng__Order__r

**Refers To:** Order

### `blng__TotalAllocatedRevenueAmtBillings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** The total revenue impact from billing can vary from the subtotal and total amount (including tax) and is used when reallocating revenue across multiple transactions. Additionally, it can be configured to create revenue schedules based on this amount.

### `blng__TotalAllocatedRevenueAmtBookings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** The total revenue impact from bookings can vary from the subtotal and total amount (including tax) and is used when reallocating revenue across multiple transactions. Additionally, it can be configured to create revenue schedules based on this amount.

### `blng__TotalRevenueBillings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** The total revenue billing amount during a specific period.

### `blng__TotalRevenueBookings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** The total revenue booking amount during a specific period.

### `blng__TotalRevenueExpectedAmtBillings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** The revenue that finance operations users expect to come from billing.

### `blng__TotalRevenueExpectedAmtBookings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** The revenue that finance operations users expect to come from bookings.

### `blng__TotalRevenueLiabilityAmtBillings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** This user-defined field represents the revenue liability linked to the billing. The revenue liability amount may vary from the subtotal and total amount (including tax). Additionally, it can be set up to generate revenue schedules, using this field as the specified amount on the revenue schedule.

### `blng__TotalRevenueLiabilityAmtBookings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** This user-defined field represents the revenue liability linked to the bookings. The revenue liability amount may vary from the subtotal and total amount (including tax). Additionally, it can be set up to generate revenue schedules, using this field as the specified amount on the revenue schedule.

### `blng__TotalRevenueMostLikelyAmtBillings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** This user-defined field is the most likely revenue impact from billing for revenue calculations when the revenue amount is uncertain. This field can differ from the subtotal and total amount (with tax).

### `blng__TotalRevenueMostLikelyAmtBookings__c`

**Type:** currency

**Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update

**Description:** This user-defined field is the most likely revenue impact from bookings for revenue calculations when the revenue amount is uncertain. This field can differ from the subtotal and total amount (with tax).

