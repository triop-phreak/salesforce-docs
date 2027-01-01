---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09cb7b4d41194f75dd6442e6fd1af3b722cfe55eaad269d5deb1f3e9e007fd21
title: Attribute Management from a Backend System in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_managing_attributes_via_a_backend_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_managing_attributes_via_a_backend_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b7dc8f290a35a87b104c9ec9877e3e6a9236e71a8d28d18f13ee1ada4ba3063
description: If a backend catalog management system defines your product attributes, import the attribute definitions into B2C Commerce with catalog import. Then prevent edits to those attributes in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Attribute Management from a Backend System in B2C Commerce

If a backend catalog management system defines your product attributes, import the attribute definitions into B2C Commerce with catalog import. Then prevent edits to those attributes in Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Catalog Elements for Externally Managed Attributes

In catalog.xsd, the `product-attribute-definitions` element uses the `complexType.AttributeDefinitions` type, which contains 2 useful elements:

- `externally-managed-flag`: Indicates that an external system manages the custom attribute values, so users can't edit them in Business Manager.
- `externally-defined-flag`: Indicates that an external system manages the custom attribute definition and imports it into B2C Commerce. Use it if you manage catalog data and product metadata in a catalog management system. B2C Commerce marks attribute definitions imported with catalog data as externally defined. You can't set `externally-defined-flag` in Business Manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note You can set most metadata attributes when you import a product attribute definition. But you can set these attributes only in Business Manager:

- `order-required-flag`
- `searchable-flag`

## Product Object Custom Attribute Definitions

B2C Commerce catalog import always sets custom product attribute definitions to not searchable and not order-required. These settings can affect your storefront, so change them in Business Manager after the import.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Carefully consider whether the new attributes affect your cart, checkout, or order information.

#### See Also

- [Site-Specific Product Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_product_attributes.htm&language=en_US)
- [Import Modes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5 "The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.")

## Delete and Create Custom Product Attribute Definitions in a Single Feed

Delete obsolete attribute definitions and create new ones in a single feed by using the `product-attribute-definitions` element in B2C Commerce.

1. In UX Studio, in the pipeline that you use to import your catalog, locate the ImportCatalog pipelet.
2. In the ImportConfiguration parameter, enter `{importAttributeDefinitions:true}`.
    
    If you don't set this option, the import process ignores the `product-attribute-definitions` element and generates an error in the import log.
3. From your backend system, generate a feed based on catalog.xsd. In the `product-attribute-definitions` element, include every externally defined attribute definition that you want to create or keep.
    
    To remove an externally defined attribute definition, leave it out of the feed. The import always uses REPLACE for `product-attribute-definitions`, in MERGE, UPDATE, or REPLACE mode. So, it removes externally defined attribute definitions that are in the database but not in the feed.
4. Import the feed with a job.
    
    If you import the feed manually in Business Manager, the import ignores the `product-attribute-definitions` element.