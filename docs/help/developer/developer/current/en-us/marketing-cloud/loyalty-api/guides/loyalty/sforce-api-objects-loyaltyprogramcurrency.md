---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a7791b2657f2b343d607dc0eaa04280a71a7b1e19130b775dd18e7bc1e95ad3
title: LoyaltyProgramCurrency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltyprogramcurrency.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogramcurrency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6310d29b6c8609d7b2282474d70806820fb4e3c9175a42b32f9a888ed231632
products:
  - Loyalty Management
---

# LoyaltyProgramCurrency

Represents qualifying and non-qualifying currencies associated with the program. Qualifying currency represents the engagement of a member with the program and it’s associated with a tier group. Non-qualifying currency represent the points that the member earns for redemption. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CostperUnit

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The cost for each currency associated with a loyalty program.

### CurrencyType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Required. The type of loyalty program currency. A qualifying currency measures a member's engagement and is used to assess the member's tier for upgrade or downgrade. A qualifying currency requires a loyalty tier group. A non-qualifying currency represents points that members earn and can redeem. A non-qualifying currency requires an expiration model, an expiration interval, and an expiration interval unit.

Possible values are:

- `NonQualifying`—Non-Qualifying
- `Qualifying`

The default value is `Qualifying`.

### DoesAllowLedgerTracing

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether points credited by accrual transactions and debited by redemption transactions for a fixed-model non-qualifying currency are traced (true) or not (false). For a fixed-duration expiration model, ledger tracing is available only when Point Tracing for Fixed Duration Currencies is turned on in Loyalty Management Settings. For an activity-based expiration model, ledger tracing is available only when Asynchronous Point Tracing for Activity-Based Currencies is turned on in Loyalty Management Settings. This field is available in API version 61.0 and later.

The default value is `false`.

### DoesAllowNegativeBalance

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a non-qualifying currency allows members to hold a negative point balance. This field is available in API version 61.0 and later.

The default value is `false`.

### ExpiryModel

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The model evaluates the type of expiration of points based on the fixed date or customer’s activity.

Possible values are:

- `Activity`
- `ActivityWithMixedSubcurrencies`—Activity With Mixed Subcurrencies
- `Fixed`

### ExpiryPeriodFrequency

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The frequency type to evaluate the expiration of currency.

### ExpiryPeriodUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Unit of the period in which currency expiration is done.

Possible values are:

- `Months`
- `Years`

### ExtendExpiration

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The field decides if the expiration date is changed on the exact day or the last day of the month.

Possible values are:

- `None`—No Extension
- `TillEndOfMonth`—Till End Of Month

### HasEscrow

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether accrued points are credited to the escrow points balance (true) or not (false). Members can redeem the points after the escrow period. This field is available in API version 53.0 and later.

The default value is `false`.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. Indicates whether the loyalty program currency is active.

The default value is `false`.

### IsPrimary

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the loyalty program currency is primary.

The default value is `false`.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the loyalty program.

This is a relationship field.

**Relationship Name:** LoyaltyProgram

**Relationship Type:** Master-detail

**Refers To:** LoyaltyProgram

### LoyaltyTierGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the loyalty tier group.

This is a relationship field.

**Relationship Name:** LoyaltyTierGroup

**Relationship Type:** Lookup

**Refers To:** LoyaltyTierGroup

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the loyalty program currency.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyProgramCurrencyChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.
