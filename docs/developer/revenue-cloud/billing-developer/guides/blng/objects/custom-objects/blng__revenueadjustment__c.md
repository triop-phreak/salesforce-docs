---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 682a60358cae1e0b1ae2f4c54d8ddf474cd58389edcd8295b973880af3b6fe7a
title: blng__RevenueAdjustment__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/objects/custom-objects/blng__revenueadjustment__c.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng__revenueadjustment__c.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c34910f4d1901f200f5bc484d51129cfa83d53b5c36f030d6ca1c59d134edf30
products:
  - Salesforce Billing
---

# blng__RevenueAdjustment__c

Represents the adjustment to increase, decrease, or transfer the available balance between revenue schedules when actual revenue differs from the initial revenue schedule.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CurrencyIsoCode`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The three-letter ISO 4217 currency code associated with the revenue adjustment when multiple currencies are enabled.

### `LastActivityDate`

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** The timestamp of when a user had last associated a task or event action with the revenue adjustment.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a revenue adjustment record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed a revenue adjustment record. If this value is null, it’s possible that the user only accessed the revenue adjustment record or a related list view (`LastReferencedDate`), but not viewed the revenue adjustment record itself.

### `Name`

**Type:** string

**Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The name of the revenue adjustment.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. The ID of the record owner.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### `blng__Account__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The parent account that’s inherited from the order product.

This field is a relationship field.

**Relationship Name:** blng__Account__r

**Refers To:** Account

### `blng__AdjustmentAmount__c`

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The total amount contributed to either increase or decrease the available balance on a revenue schedule.

### `blng__AdjustmentGroup__c`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A collection of revenue adjustments.

### `blng__Amount__c`

**Type:** currency

**Properties:** Filter, Nillable, Sort

**Description:** All revenue for a revenue adjustment that’s available to be adjusted or distributed.

This field is a calculated field.

### `blng__FinanceBook__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The finance book that records transactions related to the revenue adjustment.

This field is a relationship field.

**Relationship Name:** blng__FinanceBook__r

**Refers To:** blng__FinanceBook__c

### `blng__FinancePeriod__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The time period in which the revenue adjustment transactions are complete.

This field is a relationship field.

**Relationship Name:** blng__FinancePeriod__r

**Refers To:** blng__FinancePeriod__c

### `blng__LegalEntity__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The legal entity used to associate the revenue adjustment with other transactional records in Salesforce Billing.

This field is a relationship field.

**Relationship Name:** blng__LegalEntity__r

**Refers To:** blng__LegalEntity__c

### `blng__Notes__c`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Additional details or comments related to the revenue adjustment.

### `blng__RelatedRevenueAdjustment__c`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The total changes created through revenue adjustments based on related revenue adjustments.

This field is a relationship field.

**Relationship Name:** blng__RelatedRevenueAdjustment__r

**Refers To:** blng__RevenueAdjustment__c

### `blng__RevenueAdjustmentDate__c`

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date by which the changes to the revenue adjustment line must be incorporated.

### `blng__Status__c`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status of the revenue adjustment. Valid values are:

-   `Draft`
-   `Posted`

The default value is `Draft`.

### `blng__Type__c`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The types of revenue changes supported by the revenue adjustment. Valid values are:

-   `Adjustment`
-   `Transfer`

The default value is `Adjustment`.

