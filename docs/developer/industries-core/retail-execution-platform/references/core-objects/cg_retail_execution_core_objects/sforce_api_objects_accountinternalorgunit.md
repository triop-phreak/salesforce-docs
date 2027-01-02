---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f5bd441104df7ea447a8159452b82ee6823e53af727116d1c67dd1fc3a8c146
title: AccountInternalOrgUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_accountinternalorgunit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountinternalorgunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3394969c94dc8a836539ea5e67c7f7557aecd09916d93d9ea1d0aef31e6e188
products:
  - Consumer Goods
---
# AccountInternalOrgUnit

Each row represents the relationship between an account and a specific Internal Organization Unit, including shared attributes that apply within that unit. This object organizes account and business processes data based on markets and avoids data duplication by linking a single account record to different operational units.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The account related to the business unit.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### BusinessPartnerMatchCode

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** A composite identifier for business partners which is concatenation of the Name, State, and City account attributes. This field is used for efficient searching and matching of partner records. Example: KROGER.GA.ATL

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The Internal Organization Unit related to the account.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsOutofStockDetected

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the account had an out-of-stock (OoS) issue during the last relevant visit.

### IsProdtAvlCondDetected

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the last relevant visit detected a product availability for sale condition at the store. A condition occurs when a product expected on the shelf cannot be sold to consumers because it is available only in the backroom, has been delisted by the retailer, or is unauthorized for that store.

### IsSalesRelevant

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the account is eligible for sales activities.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PricingType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Pricing type assigned to the account for the selected Internal Organization Unit.

Possible values are:

-   `SampleOrDonation`
-   `Standard`
-   `StandardIncludingSalesTax`

### PrimaryContactId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Primary Contact of the account for the given IOU.

This is a relationship field.

**Relationship Name:** PrimaryContact

**Relationship Type:** Lookup

**Refers To:** Contact

### Priority

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Indicates the strategic priority or tier level of the account for sales and marketing activities. This field is used for resource allocation, promotional targeting, and pricing strategies.

Possible values are:

-   `A - Priority`
-   `B - Priority`
-   `C - Priority`

### TaxJurisdictionCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Identifies the tax jurisdiction or geographic area where sales taxes must be collected and remitted. Used for tax calculation, compliance reporting, and regulatory requirements.

### TradeClass

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Classifies the retail trade channel or store format for the account. This field is used for segmentation, reporting, and targeted promotions. Examples: Supermarket (SM), Convenience Stores, Drug Stores, Hypermarket, Gas Station.

Possible values are:

-   `CC`
-   `ConvenienceStores`
-   `DiscountStores`
-   `Grocery`
-   `Hotel`
-   `Kiosk`
-   `SM`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountInternalOrgUnitHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountInternalOrgUnitOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountInternalOrgUnitShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
