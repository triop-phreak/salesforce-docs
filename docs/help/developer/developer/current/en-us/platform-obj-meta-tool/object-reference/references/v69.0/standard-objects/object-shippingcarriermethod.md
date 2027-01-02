---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5e693df05b34718b78021c6eb92c8cc085e038638494e7ec004acf160386c9a
title: ShippingCarrierMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shippingcarriermethod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarriermethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6185a5bdda9a1be6e466fc9795ef2a9154631d05033f24008c10e4f951e13e74
products:
  - Salesforce Platform
---
# ShippingCarrierMethod

Shipping service provided by a shipping carrier. Examples include Ground, 2Day, and NextDay. Service depends on the range of transit times available for each carrier.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The ShippingCarrierMethodId object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### ExternalReference

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique code, reference, or identifier for the shipping carrier associated with the delivery. Can be used for internal tracking or integration purposes.

### FridayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ManagedShippingCarrierMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Salesforce-managed shipping carrier method that provides estimated transit times.

### MaxTransitTime

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Maximum amount of time required for the carrier to transport and deliver an order. Measured in a specific unit, such as days, hours, or weeks.

For example, if the maximum transit time is set to 3, the carrier takes no more than 3 units of the specified transit time unit to deliver the order.

### MinTransitTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Minimum amount of time required for the carrier to transport and deliver an order. Measured in a specific unit, such as days, hours, or weeks.

For example, if the minimum transit time is set to 1, the carrier takes at least 1 unit of the specified transit time unit to deliver the order.

### MondayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the shipping carrier associated with the delivery.

### ProcessingTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ProcessingTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 67.0

### SaturdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ShippingCarrierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Id of the company or service responsible for transporting and delivering the order to the customer.

This is a relationship field.
- **Relationship name:** ShippingCarrier
- **Relationship type:** relationship
- **Refers to:** [ShippingCarrier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shippingcarrier.html)

### ShippingScope

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Type of shipping carrier method.

The default value is `Domestic`.
- **Possible values:**
  - **Domestic** — Domestic (default)
  - **DomesticAndInternational** — DomesticAndInternational
  - **International** — International
- **Default value:** Domestic

### SundayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### ThursdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### TransitTimeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Unit of measurement used for transit time. Specifies the time interval in which the minimum and maximum transit times are expressed.

The available options are:
- **Possible values:**
  - **Days** — Days
  - **Hours** — Hours
  - **Weeks** — Weeks

### TuesdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### WednesdayPickUpTime

- **Type:** time
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ShippingCarrierMethodHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ShippingCarrierMethodFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

