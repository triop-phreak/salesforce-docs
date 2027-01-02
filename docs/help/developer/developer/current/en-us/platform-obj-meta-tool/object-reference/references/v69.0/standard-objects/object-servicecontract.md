---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3196e87d44549c6552e9e6ca78e2d05a26d7c8bcb2ca03fa8620869d7cb8d2
title: ServiceContract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-servicecontract.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4135a54eb395fdf80da3ca7b4bd0fa46e2f1e0d5b012b3084ceb3700ac3c1fd7
products:
  - Salesforce Platform
---
# ServiceContract

Represents a customer support contract (business agreement).

## Version

Introduced in API version 18.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the account associated with the service contract.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ActivationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The initial day the service contract went into effect (whereas `StartDate` may include a renewal date).

### AdditionalDiscount

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Extra discount percentage for the service contract.

### ApprovalStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Approval status of the service contract.

### BillingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the billing address. Read-only. See Address Compound Fields for details on compound address fields.

### BillingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. Maximum size is 40 characters.

### BillingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. Maximum size is 40 characters.

### BillingCountryCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code for the service contract’s billing address.

### BillingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### BillingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `BillingLongitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### BillingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `BillingLatitude` to specify the precise geolocation of a billing address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### BillingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. Maximum size is 20 characters.

### BillingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details for the billing address. Maximum size is 20 characters.

### BillingStateCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO state code for the service contract’s billing address.

### BillingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Street address for the billing address.

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Required. ID of the Contact associated with the service contract. Must be a valid ID.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### ContractNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** Unique number automatically assigned to the service contract.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the service contract.

### Discount

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** Discount percentage for the service contract.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The last day the service contract is in effect.

### GrandTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total price of the service contract plus shipping and taxes.

### LineItemCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of ContractLineItem records associated with the service contract.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the service contract.

### ParentServiceContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The service contract’s parent service contract, if it has one.
- **Relationship name:** ParentServiceContract
- **Relationship type:** relationship
- **Refers to:** [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html)

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Pricebook2 associated with the service contract. Must be a valid ID.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### RootServiceContractId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** (Read only) The top-level service contract in a service contract hierarchy. Depending on where a service contract lies in the hierarchy, its root could be the same as its parent.
- **Relationship name:** RootServiceContract
- **Relationship type:** relationship
- **Refers to:** [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html)

### ShippingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the shipping address. Read-only. See Address Compound Fields for details on compound address fields.

### ShippingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. Maximum size is 40 characters.

### ShippingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. Country maximum size is 40 characters.

### ShippingCountryCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code for the service contract’s shipping address.

### ShippingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### ShippingHandling

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### ShippingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `ShippingLongitude` to specify the precise geolocation of a shipping address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places.

### ShippingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `ShippingLatitude` to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places.

### ShippingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. Postal code maximum size is 20 characters.

### ShippingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Details of the shipping address. State maximum size is 20 characters.

### ShippingStateCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO state code for the service contract’s shipping address.

### ShippingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street address of the shipping address. Maximum of 255 characters.

### SpecialTerms

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Any terms specifically agreed to and tracked in the service contract.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The first day the service contract is in effect.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the service contract, such as Inactive.

### Subtotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total of the service contract line items (products) before discounts, taxes, and shipping are applied.

### Tax

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Total taxes for the service contract.

### Term

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Number of months that the service contract is valid.

### TotalPrice

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Total of the contract line items (products) after discounts and before taxes and shipping.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceContractChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [ServiceContractFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 23.0.

- [ServiceContractHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ServiceContractOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontractownersharingrule.md)

- [ServiceContractShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

