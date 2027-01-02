---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8173dcbb690dfaafefc1239a182c6c79d0a323fac3a586b3b06d3450e89d85a4
title: Transaction Management Fields on Order Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-fields-on-order-action.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-fields-on-order-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 164eb487cea69165aafc789c1fa1699911112a9c4765ea1bb77cb42f4e5c7356
products:
  - Revenue Cloud
---

# Transaction Management Fields on Order Action

Standard and custom fields extend the standard Order Action object for use in Transaction Management. This object is available in API version 55.0 and later.

## Special Access Rules

To view these fields, you must have the Revenue Cloud Advanced license. See [Order Action](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_orderaction.htm) for fields on the Salesforce platform object.

## Fields

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The business action that created the order product.

Valid values are:

-   `Add`
-   `Amend`
-   `Cancel`
-   `No Change`—A child product was added to the bundle, but the top-level product in the bundle was otherwise unchanged.
-   `Renew`

