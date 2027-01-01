---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 231f6bc7bb98afed4174df03a588ed561853443775981c0f45f927228e46483f
title: Product List Object Import/Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_list_object_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_list_object_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21649bff487a8c3b2e851cbf74ef426caafea4a27fddf75dc277e498570f5e3f
description: Use the productlist.xsd schema file to import and export product lists.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Product List Object Import/Export in B2C Commerce

Use the productlist.xsd schema file to import and export product lists.

_Granularity:_ selected product list

The import/export directory for product lists is customer.

The productlist.xsd supports the following elements:

- Optional _mode_ in _product-list_ element
- Optional child element _items_ in _product-list_ element
- Optional child element _list-id_ in _product-list_ element
- Optional _type_ attribute in _registrant_ element
- Optional child element _type_ in _event_ element
- _address-id_ attribute in _shipping-address_ and _post-event-shipping-address_ elements

## Import Product Lists

Some reasons to import product lists are as follows:

- To import data (for example, wish lists) from a legacy platform.
- To feed gift registries created offline (in-store with a scanner) to allow gift purchase by people who don't have convenient access to a store.
- To update registries as customers purchase items on/offline.

Product list import supports the DELETE, UPDATE, REPLACE, and MERGE modes. Product list import skips anonymous product lists (without an owner). The child element _address-id_ of the _Address_ element is sufficient for import - address values aren’t updated, but an existing address that matches the _address-id_ is sufficient to create the assignment to the list.

- The product list has a _list-id_ configured:
    - The import updates existing product lists in the MERGE and UPDATE modes.
    - The import recreates existing product lists in the REPLACE mode.
    - Existing product lists aren't imported in the REPLACE and MERGE modes with the configured ID.
- The product list doesn't have a _list-id_ configured:
    - The import creates product lists in the REPLACE and MERGE modes with a random ID.

## Export Product Lists

The product list export includes custom attributes for product list items and the customer email address.

## Business Manager Location

**Customers** | **Import & Export**

## Pipelets

ImportProductLists

_Granularity:_ passed product lists.