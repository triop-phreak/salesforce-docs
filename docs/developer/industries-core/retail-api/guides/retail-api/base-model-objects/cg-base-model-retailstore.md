---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee49af724c3303df35bb986333df8d0b4685e8768b8fe295c7f0bbaa4fc9ee88
title: RetailStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-retailstore.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 819a6c28d9c4d199751d154ed3c627f811b375519d3e3cb9a16017177c115ded
products:
  - Consumer Goods
---

# RetailStore

Create records for physical retail stores associated to business accounts. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the parent account to which the retail store belongs.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Master-Detail

**Refers To:** Account

### Address

**Type:** address

**Properties:** Filter, Nillable

**Description:** Address of the retail store. This field is available in API version 51.0 and later.

This is a compound field. The individual components are available as Street, City, State, PostalCode, Country, Latitude, Longitude, and GeocodeAccuracy.

### City

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** City where the retail store is located. This field is available in API version 51.0 and later.

### Country

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Country where the retail store is located. This field is available in API version 51.0 and later.

### DeliveryFrequency

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of times orders are delivered to the store with the specified frequency type.

### DeliveryFrequencyType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The frequency at which orders are delivered to the store. This is a static picklist. The values of the picklist aren’t displayed in the Object Manager.

Possible values are:

-   `Daily`
-   `Weekly`
-   `Monthly`

### DeliveryMethod

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The method used for delivering orders to the store.

Possible values are:

-   `Van`
-   `Truck`

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** User-defined description of the store.

### GeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Geocode for the retail store. This field is available in API version 51.0 and later.

Possible values are:

-   `Address`
-   `NearAddress`
-   `Block`
-   `Street`
-   `ExtendedZip`
-   `Zip`
-   `Neighborhood`
-   `City`
-   `County`
-   `State`
-   `Unknown`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Latitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Latitude of the retail store. This field is available in API version 51.0 and later.

### LocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Identifier of a retail store’s geographical location.

This is a relationship field.

**Relationship Name:** Location

**Relationship Type:** Lookup

**Refers To:** Location

### Longitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Longitude of the retail store. This field is available in API version 51.0 and later.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Unique identifier for the store.

### OperatingHoursId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the store operating hours.

This is a relationship field.

**Relationship Name:** OperatingHours

**Relationship Type:** Lookup

**Refers To:** OperatingHours

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the retail store record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PaymentMethod

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Method of payment used for transactions of orders.

Possible values are:

-   `Cash`
-   `Credit`
-   `Check`

### PostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Postal code of the retail store address. This field is available in API version 51.0 and later.

### PreferredVisitHoursId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the preferred hours for store visits.

This is a relationship field.

**Relationship Name:** PreferredVisitHours

**Relationship Type:** Lookup

**Refers To:** OperatingHours

### PrimaryContactId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Name of the store manager that is associated with the account.

This is a relationship field.

**Relationship Name:** PrimaryContact

**Relationship Type:** Lookup

**Refers To:** Contact

### Priority

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The priority of the store.

Possible values are:

-   `High`
-   `Medium`
-   `Low`

### RecommendedVisitFrequency

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The recommended number of store visits.

### RecommendedVisitFrequencyType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The recommended frequency type for store visits.

Possible values are:

-   `Day`
-   `Week`
-   `Month`

### RetailLocationGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the store group with which the store is associated.

This is a relationship field.

**Relationship Name:** RetailLocationGroup

**Relationship Type:** Lookup

**Refers To:** RetailLocationGroup

### State

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** State where the retail store is located. This field is available in API version 51.0 and later.

### StoreType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Type of the store. This value is used when setting up policies for the store.

Possible values are:

-   `Regular Store`
-   `Flagship Store`
-   `Virtual Store`
-   `Van Store`

### Street

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Street where the retail store is located. This field is available in API version 51.0 and later.
