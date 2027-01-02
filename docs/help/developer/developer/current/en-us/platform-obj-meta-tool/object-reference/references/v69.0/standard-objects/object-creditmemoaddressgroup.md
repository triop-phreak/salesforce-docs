---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ca4324ce4d0bcc1e873824acc3e119d5e495a8fad05617d15d93d4b07a2f84e
title: CreditMemoAddressGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-creditmemoaddressgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemoaddressgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4ce1957f3e3584487b440259f520806a4082f659428cc7b807560fd2e7566e4
products:
  - Salesforce Platform
---

# CreditMemoAddressGroup

Stores the buyer's address information, which is used to determine the amount of tax to credit to a buyer when a credit memo is issued.

## Version

Introduced in API version 55.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/sforce_api_objects_creditmemoaddressgroup.htm).

## Fields

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Buyer’s address.

### City

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Buyer's city.

### Country

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Buyer's country.

### CreditMemoAddressGroupNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number, such as 0000123, that represents the address group.

### CreditMemoId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the credit memo associated with the address group.

This field is a relationship field.
- **Relationship name:** CreditMemo
- **Relationship type:** relationship
- **Refers to:** [CreditMemo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-creditmemo.html)

### CurrencyIsoCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Three-letter ISO 4217 currency code associated with the credit memo.

The default value is USD.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The accuracy rating for the geocode of the address group. An accuracy rating contains information about the location of a latitude and longitude.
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

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed a record related to this address group.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed this address group.

### Latitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Latitude of the buyer’s address.

### Longitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Longitude of the buyer’s address.

### PostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The buyer’s postal code or ZIP code.

### State

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The buyer’s state.

### Street

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The buyer’s street number and name.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CreditMemoAddressGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

