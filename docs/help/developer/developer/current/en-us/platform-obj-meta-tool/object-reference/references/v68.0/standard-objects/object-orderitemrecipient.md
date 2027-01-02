---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6edacb43f485bc93d3c5bc8d8030c055f4995d6e1162586725474f9a7814bcf7
title: OrderItemRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-orderitemrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7847e7743c0fff481f12aa6f1b8bfc6c62028faff315198cadec4e96ca7aecc6
products:
  - Salesforce Platform
---
# OrderItemRecipient

Represents a site, employee, or other entity for which services are being ordered. This includes essential details such as the recipient's name, contact information, and the specific site or location where the services will be provided.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the customer's site or location.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The order associated with the recipient.

This field is a relationship field.
- **Relationship name:** Order
- **Relationship type:** masterdetail
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### RecipientType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the type of recipient of the order.

The default value is `Location`.
- **Possible values:**
  - **Location** — Location (default)
  - **Subscriber** — Subscriber
- **Default value:** Location

### ServiceAccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ServiceAccount
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ServiceAddrValidationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the address was validated.

### ServiceAddrValidationMsg

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The message sent after the validation of the address.

### ServiceAddrValidationResult

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the status of the address validation.

The default value is `Success`.
- **Possible values:**
  - **Fail** — Fail
  - **Partial Success** — Partial Success
  - **Success** — Success (default)
- **Default value:** Success

### ServiceAddress

- **Type:** address
- **Properties:** Filter
- **Description:** The address where the recipient receives the order.

### ServiceCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city where the recipient receives the order.

### ServiceCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country where the recipient receives the order.

### ServiceCountryCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ServiceGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the accuracy level of the geocoded address coordinates.
- **Possible values:**
  - **Address** — Address
  - **Block** — Block
  - **City** — City
  - **County** — County
  - **ExtendedZip** — ExtendedZip — Extended Zip
  - **NearAddress** — NearAddress — Near Address
  - **Neighborhood** — Neighborhood
  - **State** — State
  - **Street** — Street
  - **Unknown** — Unknown
  - **Zip** — Zip

### ServiceLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latitude of the location where the recipient receives the order.

### ServiceLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The longitude of the location where the recipient receives the order.

### ServicePostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code of the address.

### ServiceState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state where the recipient receives the order.

### ServiceStateCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ServiceStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street where the recipient receives the order

### ServiceabilityCheckDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the serviceability check was done.

### ServiceabilityData

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The information about serviciability, such as broadband connection, download, and upload speeds available at the address.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderItemRecipientChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [OrderItemRecipientFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [OrderItemRecipientHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OrderItemRecipientOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [OrderItemRecipientShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

