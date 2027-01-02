---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df82fa73a74c885ad4394d7cf91f4ab8b2e7340fd643e197aa84f1ca3b97d46a
title: InvoiceAddressGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-invoiceaddressgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceaddressgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd7d1b2d7430de7d4c8f57096b5d75d3a1cfc40c7112870aae6e500cfaa16424
products:
  - Salesforce Platform
---
# InvoiceAddressGroup

Stores the buyer's address information.

## Version

Introduced in API version 55.0.

## Supported Calls

`delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Special Access Rules
- This object is available with Subscription Management and Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoiceaddressgroup.md).

## Fields

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** Buyer's address. Compound field that summarizes the invoice address group's address component fields.

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The buyer's city.

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The buyer's country.

### CountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The accuracy rating for the geocode of the address group. The accuracy rating contains information about the location of a latitude and longitude.

### GroupingKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 62.0

### InvoiceAddressGroupNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number, such as DOC-000001.

### InvoiceAddressGroupReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### InvoiceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the invoice associated with the address group.

This field is a relationship field.
- **Relationship name:** Invoice
- **Relationship type:** masterdetail
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The buyer's latitude.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The buyer's longitude.

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The buyer's postal code or ZIP code.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The buyer's state.

### StateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The buyer's street.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [InvoiceAddressGroupHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

