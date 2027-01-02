---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14ce0d789f137f8d366f992cd26836fd30766e46058916fb1d962c00f7f03e8e
title: Penny Perfect Pricing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/penny-perfect-pricing/guides/overview.md
canonical_url: https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a938c6e2a9286e0775c2c851276254090c0ea54133f9f1467dba9de674c0428
products:
  - Industry Solutions
---
# Penny Perfect Pricing

Penny Perfect Pricing provides accurate, real-time pricing for advanced order line items in Manufacturing, Automotive, and Consumer Goods. Use the Penny Perfect Pricing REST APIs to price a customer's order line items as an order is built. It also works with related APIs to set up pricing data, place orders, and flatten account hierarchies for reporting and analytics.

With Penny Perfect Pricing and the APIs it works with, you can:

- Get instant prices for a customer's order line items.
- Calculate final prices for an order.
- Set up the pricing data that price calculations rely on.
- Place a complete order in a single request.
- Flatten account hierarchies to speed up reporting and analytics.

Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud extend the standard Salesforce platform with a set of standard and custom objects that support advanced (SAP-style) pricing calculation, alongside the account hierarchy and product catalog objects that pricing relies on. This reference describes the objects that make up that "Pricing" object domain: the Penny Perfect Pricing engine (Pricing Calculation Schema, Pricing Specification, Pricing Search Strategy, Pricing Key Type/Attribute, External Pricing Key Value) plus the account and product objects shared with Advanced Orders.

Each object's reference lists its description, supported API calls, any special access rules, and its fields (including, for each relationship field, its relationship name and the object(s) it refers to), plus its associated objects (such as feed, history, and sharing objects), where documented.

Note on API version availability: All 19 objects covered in this guide are available in API version 68.0 and later.

Note on shared objects: Account, AccountAccountRelation, InternalOrganizationUnit, PartyRoleRelation, and Product2 are foundational objects also documented in the Object Reference for the Salesforce Platform or a companion cloud developer guide (direct links are in the Data Model). AccountFlattenedHierarchy, AccountInternalOrgUnit, AccountRole, and InternalOrgUnitUser are additional shared objects with no single canonical external reference; their full documentation is in this guide, under Other Shared Objects.

## Standard Objects

Penny Perfect Pricing uses standard Salesforce objects to store the pricing data used to calculate prices. For the list of standard objects and their key fields, see [Standard Objects](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/standard-objects.html).

## Business APIs

Use the Penny Perfect Pricing Business API to get instant pricing for advanced order line items. For the APIs that Penny Perfect Pricing works with, see [Penny Perfect Pricing Business APIs](https://developer.salesforce.com/docs/industries/penny-perfect-pricing/guide/business-apis.html).
