---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82b0b14d485665ad8f9c6b89348267a80157b934fba942ceceaac8bbd7a7da28
title: RetailStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_retailstore.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_retailstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be23cc6f7d90964ce1ad1a2ea96b5cf7af9bf20450e733342d69c5799c1c4b8b
products:
  - Consumer Goods
---
# RetailStore

Create records for physical retail stores associated to business accounts.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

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

**Description:** City where the retail store is located.

### Country

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Country where the retail store is located.

### DeliveryFrequency

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of times orders are delivered to the store with the specified frequency type.

### DeliveryFrequencyType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The frequency at which orders are delivered to the store. Possible values are: Daily Monthly Weekly. This is a static picklist. The values of the picklist aren’t displayed in the Object Manager.

Possible values are:

-   `Daily`
-   `Monthly`
-   `Weekly`

### DeliveryMethod

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The method used for delivering orders to the store. Possible values are: Truck Van

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** User-defined description of the store.

### GeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Geocode for the retail store.

Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit related to the secondary placement specification.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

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

**Description:** Latitude of the retail store.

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

**Description:** Longitude of the retail store.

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

**Description:** Postal code of the retail store address.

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

**Description:** The priority of the store. Possible values are: High Low Medium

Possible values are:

-   `High`
-   `Low`
-   `Medium`

### RecommendedVisitFrequency

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The recommended number of store visits.

### RecommendedVisitFrequencyType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The recommended frequency type for store visits. Possible values are: Day Month Week

Possible values are:

-   `Day`
-   `Month`
-   `Week`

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

**Description:** State where the retail store is located.

### StoreType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Type of the store. This value is used when setting up policies for the store. Possible values are: Flagship Store Regular Store Van Store Virtual Store

### Street

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Street where the retail store is located.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[RetailStoreHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[RetailStoreOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[RetailStoreShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
