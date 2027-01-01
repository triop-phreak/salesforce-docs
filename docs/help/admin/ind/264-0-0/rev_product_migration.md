---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aae80dd9331567c9fc5aaa0eb83a83a2fa4adea73f5582615e6c1511490d4613
title: Migrate Product Data to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_product_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_product_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baef8b5c3d15ffb782f8c9c913e6cc6bf93a519d27d93fe2ed565fd8b1f5c8a9
description: Migrating your product catalog from Salesforce CPQ to Revenue Cloud is more than a data transfer. It's an architectural evolution from a metadata-heavy configuration to an attribute-driven model. By transitioning to Revenue Cloud, you can eliminate catalog bloat, simplify bundle maintenance, and decouple how a product is defined from how it is sold.
products:
  - Revenue Cloud
release: "264"
---
# Migrate Product Data to Revenue Cloud

Migrating your product catalog from Salesforce CPQ to Revenue Cloud is more than a data transfer. It's an architectural evolution from a metadata-heavy configuration to an attribute-driven model. By transitioning to Revenue Cloud, you can eliminate catalog bloat, simplify bundle maintenance, and decouple how a product is defined from how it is sold.

- **[Migrate Products and Product Attributes to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_product_and_attributes_migration.htm&release=264.0.0&type=5)**  
    When migrating from Salesforce CPQ to Revenue Cloud, understanding the way product structures and attributes are defined is critical for a successful transition. Product Catalog Management in Revenue Cloud enables you to consolidate your catalog while simplifying maintenance through an attribute-driven data model.
- **[Migrate Product Bundles to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_product_bundle_migration.htm&release=264.0.0&type=5)**  
    When migrating from Salesforce CPQ to Revenue Cloud, the fundamental concept of bundling, that is selling multiple items together as a single unit, remains. However, Revenue Cloud shifts configuration from a purely relationship-based model to a structured, component-based model that leverages product classifications for dynamic inclusion.
- **[Migrate Product Selling Models to Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_product_selling_models_migration.htm&release=264.0.0&type=5)**  
    When migrating from Salesforce CPQ to Revenue Cloud, the method for defining how a product is sold, such as one-time, subscription, or evergreen, changes significantly. Revenue Cloud uses product selling models, decoupling the selling method from the product definition. This shift allows a single Product record to support multiple selling strategies simultaneously, reducing catalog duplication.
- **[Create Products and Price Book Entries](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_pricebookentries_and_products.htm&release=264.0.0&type=5)**  
    Before you migrate asset data, create Product and Price Book Entry records that the asset data references. Use the composite graph and sObject API to create these records.