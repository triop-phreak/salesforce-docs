---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1969395988cb6990562bce74ba149644fcaa6206d5655d4b47076c8131e7d53
title: SfdcCustomerForPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sfdccustomerforpartner.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdccustomerforpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 035ee975185ca5ba8f0d08bc3338acba216e371fc48c72ce8128588c76c584a9
products:
  - Salesforce Platform
---
# SfdcCustomerForPartner

Represents a customer associated with a Salesforce partner. Records appear in the Partner Business Org (PBO) and represent a partner's customer for the purpose of storing billing information.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References a specific account from the Account object in the PBO.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### BillingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The default billing address for the customer, used to seed the billing address into new offers. Compound field.

### BillingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The customer billing city.

### BillingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The customer billing country.

### BillingCustomerOrg

- **Type:** string
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. 18 chararacter org ID that represents the billing org for a partner's customer. Must be a Paid Org.

### BillingEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The default email address of the customer who receives billing details, used to seed new offers. This is typically someone in the accounting department.

### BillingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of geocoded billing address.
- **Possible values:**
  - **Address**
  - **Block**
  - **City**
  - **County**
  - **ExtendedZip**
  - **NearAddress**
  - **Neighborhood**
  - **State**
  - **Street**
  - **Unknown**
  - **Zip**

### BillingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latitude geo-coordinate for customer billing address.

### BillingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The longitude geo-coordinate for customer billing address .

### BillingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal/zip code of the customer billing address.

### BillingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state of the customer billing address.

### BillingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street of the customer billing address.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate), but not viewed it.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the customer.

### ShippingAddress

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The default shipping address of the partner's customer. Compound field.

### ShippingCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city of the customer shipping address.

### ShippingCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country of the customer shipping address.

### ShippingGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Accuracy level of geocoded shipping address.
- **Possible values:**
  - **Address**
  - **Block**
  - **City**
  - **County**
  - **ExtendedZip**
  - **NearAddress**
  - **Neighborhood**
  - **State**
  - **Street**
  - **Unknown**
  - **Zip**

### ShippingLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latitude geo-coordinate for customer shipping address.

### ShippingLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The longitude geo-coordinate for customer shipping address.

### ShippingPostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal/zip code of the shipping address.

### ShippingState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state of the customer shipping address.

### ShippingStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street of the customer shipping address.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SfdcCustomerForPartnerOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SfdcCustomerForPartnerShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

