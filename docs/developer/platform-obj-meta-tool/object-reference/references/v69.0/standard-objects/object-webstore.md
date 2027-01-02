---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ea2c63e1c5ac256e7b2a05f6c31337f0aa5bfbf694fc706b69fecd0d382d531
title: WebStore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webstore.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dee7f2c1eb05a1026e63c8165d49663b2229f018fe9d5bab6ba8871e5054f271
products:
  - Salesforce Platform
---
# WebStore

Represents a B2B or D2C store.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must:

- Have CRUD read permission to access this object
- Be a Salesforce admin with CRUD create permission to create a new record in this object

## Fields

### CheckoutTimeToLive

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Amount of time in minutes that a B2B checkout stays active and doesn’t expire. If you use a `Null` value, your checkout never expires. If you use a `0` value, checkout is disabled.

### CheckoutValidAfterDate

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 50.0
- **Description:** A timestamp in the default server timezone (GMT). All B2B checkouts that start before this date are considered expired. A `Null` value means that all checkouts are valid. Example format: 2020-07-14T14:27:00.000Z.

### Country

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Two-digit ISO code of the store's country. Purchases can be shipped only to the country assigned to the store.

### CurrencyIsoCode

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The default value is `USD`.
- **Possible values:**
  - **USD** — U.S. Dollar

### DefaultLanguage

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The primary supported language for your store.
- **Possible values:**
  - **da** — Danish
  - **de** — German
  - **en_US** — English
  - **es** — Spanish
  - **en_MX** — Spanish (Mexico)
  - **fi** — Finnish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **ko** — Korean
  - **nl_NL** — Dutch
  - **no** — Norwegian
  - **pt_BR** — Portuguese (Brazil)
  - **ru** — Russian
  - **sv** — Swedish
  - **th** — Thai
  - **zh_CN** — Chinese (Simplified)
  - **zh_TW** — Chinese (Traditional)

### DefaultTaxLocaleType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Tax type of the store.
- **Possible values:**
  - **Gross** — Prices include tax
  - **Net** — Prices don't include tax

### DefaultTaxPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** The default tax policy for the store. This field is a relationship field.
- **Relationship name:** DefaultTaxPolicy
- **Relationship type:** relationship
- **Refers to:** [TaxPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxpolicy.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the store.

### ExternalReference

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Identifies the instance of B2C Commerce. Format is `<<SiteId>>@<<InstanceId>>.` This field is available in API version 54.0 and later.

### GuestBuyerProfileId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the GuestBuyerProfile associated with the store. GuestBuyerProfile determines what buyer groups are part of the profile. The guest buyer groups then determine the entitlements and pricing of products for the guest buyer.

### GuestCartTimeToLive

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The time that a guest cart is to remain valid before it expires. The default value is 168 hours (7 days), and the maximum value is 720 hours (30 days).

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced and not viewed directly.

### LocationId

- **Type:** reference
- **Properties:** Filter, Group, Nillible, Sort
- **Description:** The location associated with the address.

### MaxValuesPerFacet

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of values that can be added to a facet.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the catalog.

### OptionsAutoFacetingEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 50.0
- **Description:** If enabled (True), the most relevant search facets are automatically returned, in addition to the configured search facets, in the product search results. If disabled (False), only the configured search facets are returned. The default is `False`.See [Add Product Search Filters (Facets).](https://help.salesforce.com/s/articleView?id=commerce.comm_search_add_filters.htm&type=5)for more information.

### OptionsCartAsyncProcessingEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 59.0
- **Description:** Indicates whether add-to-cart requests are processed asynchronously (`True`) or not (`False`). The default value is `True`.

### OptionsCartCalculateEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 59.0
- **Description:** Indicates whether the cart calculate extension is enabled (`True`) or not (`False`). The default value is `False`.

### OptionsCartToOrderAutoCustomFieldMapping

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 57.0
- **Description:** Indicates whether custom field mapping for cart and order objects is enabled (`True`) or not (`False`). The default value is `True`.

### OptionsDuplicateCartItemsEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 59.0
- **Description:** Indicates whether a cart can include multiple items with the same product ID (True) or not (False). The default value is `False`.

### OptionsGuestBrowsingEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether guest browsing is enabled for this store. Set the option to `True` to allow guest buyers access to products in the store.

### OptionsGuestCartEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 58.0
- **Description:** Indicates whether guest cart access is enabled for a store created with an LWR template. Set the option to `True` to allow guest buyers access to products in the store.

### OptionsGuestCheckoutEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 58.0
- **Description:** Indicates whether guest checkout access is enabled for a store created with an LWR template. Set the option to `True` to allow guest buyers access to products in the store.

### OptionsPreserveGuestCartEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 60.0
- **Description:** Indicates whether cart contents are preserved when a guest logs in to the store. Set the option to `True` to preserve guest carts.

### OptionsSkipAdditionalEntitlementCheckForSearch

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 52.0
- **Description:** By default, user entitlement checks are run as part of a search index rebuild and again when product search results are returned. Skips the second check to promote faster search performance. Set the option to `True` to skip additional entitlement checks on a search.

### OrderActivationStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Status of the order.
- **Possible values:**
  - **Activated**
  - **Draft**

### OrderLifeCycleType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates whether order summaries are processed with Order Management features: This field is available in API version 55.0 and later.
- **Possible values:**
  - **Managed**
  - **Unmanaged**

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates the owner of the store. This field is available in API 53.0 or later.

This is a relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PaginationSize

- **Type:** int
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** Dimensions of the page.

### PricingStrategy

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The default value is `LowestPrice`.
- **Possible values:**
  - **LowestPrice** — Best Price (default)
  - **Priority** — Priority Price.
- **Default value:** LowestPrice

### ProductGrouping

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 52.0
- **Description:** Determines whether product variations are listed individually in search results or are represented by the parent product, which links to its children.
- **Possible values:**
  - **NoGrouping** — Variations are listed individually in search results.
  - **VariationParent** (default) — The parent product is returned in search results with a link to its children.
- **Default value:** VariationParent

### SortByPriceBookId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates the price book used for the sorting rule. 

This is a relationship field.
- **Relationship name:** SortByPriceBook
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### StrikethroughPricebookId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the strikethrough price book.

### SupportedCurrencies

- **Type:** textarea
- **Properties:** Create, Defaulted on create, Nillable, Update
- **Description:** Currencies supported in the store.

### SupportedLanguages

- **Type:** textarea
- **Properties:** Create, Defaulted on create, Nillable, Update
- **Description:** Languages supported in the store.

### Type

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Type of store that can be created.
- **Possible values:**
  - **B2B** (default)
  - **B2C**
  - **B2CE**
  - **OMS**
- **Default value:** B2B

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WebStoreEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

