---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 924553adb632fc8b2e7d1b378d1320784e58805542be1c370b378e4ae6cb2ce1
title: Advanced Orders for Telesales
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/overview.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4a239243bf60b9bcc065305e13b656d320026e3f7b6da9f7abdf01326c772a4
products:
  - Industry Solutions
---
# Advanced Orders for Telesales

Advanced Orders for Telesales helps sales reps quickly build and place large orders during telesales interactions. Use the Advanced Order REST APIs to browse assortments and products, get a customer's previously ordered products and valid delivery dates, get instant pricing for order line items, and place orders in a single request for Manufacturing, Automotive, and Consumer Goods telesales.

With the Advanced Order Business APIs, you can:

- Retrieve the product assortments available to a customer account for an order specification.
- Get a filtered product list, search the product catalog, and view category hierarchies.
- Get the products a customer previously ordered, with quantities aggregated by unit of measure.
- Get the valid delivery date range for an order based on lead-time configuration.
- Get instant pricing for order line items.
- Place an order in one request by submitting its products, pricing, and tax preferences together.

Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud extend the standard Salesforce platform with a set of standard and custom objects that support account-based selling, assortment and location management, inventory movement, product cataloging, and advanced order capture. This reference describes the objects that make up that "Orders" object domain — spanning the account hierarchy, assortment/location model, inventory operations, standard product catalog objects, and the Advanced Orders feature.

Each object's reference lists its description, supported API calls, any special access rules, and its fields (including, for each relationship field, its relationship name and the object(s) it refers to), plus its associated objects (such as feed, history, and sharing objects), where documented.

Note on API version availability: All 29 objects covered in this guide are available in API version 68.0 and later.

Note on shared objects: Account, AccountAccountRelation, InternalOrganizationUnit, PartyRoleRelation, and Product2 are foundational objects also documented in the Object Reference for the Salesforce Platform or a companion cloud developer guide (direct links are in the Data Model). AccountFlattenedHierarchy, AccountInternalOrgUnit, AccountRole, and InternalOrgUnitUser are additional objects shared with the companion Penny Perfect Pricing guide, with no single canonical external reference; their full documentation is in this guide, under Other Shared Objects.

## Standard Objects

Advanced Orders for Telesales uses standard Salesforce objects to store order, product, and assortment data. For the list of standard objects and their key fields, see [Standard Objects](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/standard-objects.html).

## Business APIs

Use the Advanced Order Business APIs to browse assortments and products, retrieve historical orders and delivery dates, and place orders. For the resources, request bodies, and response bodies, see [Advanced Order Business APIs](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/business-apis.html).
