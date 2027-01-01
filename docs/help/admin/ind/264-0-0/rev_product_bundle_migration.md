---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 934ea5d19493309a695ec1fe7e17035f0a6943ea88d83c99ba7c27f4f5d19a85
title: Migrate Product Bundles to Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_product_bundle_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_product_bundle_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6233c9f7389d6af85a35afbbc9de405f33e37aff6119a917ac209ad91620320b
description: When migrating from Salesforce CPQ to Revenue Cloud, the fundamental concept of bundling, that is selling multiple items together as a single unit, remains. However, Revenue Cloud shifts configuration from a purely relationship-based model to a structured, component-based model that leverages product classifications for dynamic inclusion.
products:
  - Revenue Cloud
release: "264"
---
# Migrate Product Bundles to Revenue Cloud

When migrating from Salesforce CPQ to Revenue Cloud, the fundamental concept of bundling, that is selling multiple items together as a single unit, remains. However, Revenue Cloud shifts configuration from a purely relationship-based model to a structured, component-based model that leverages product classifications for dynamic inclusion.

## Core Differences between Salesforce CPQ and Revenue Cloud

In Salesforce CPQ, bundles are defined strictly through product options and product features. Revenue Cloud builds bundles using a hierarchy of components.

  
| Element | Salesforce CPQ | Revenue Cloud |
| --- | --- | --- |
| Structure | A parent product is related to child products through Product Option records. | A bundle is defined by its structure. You add product related components, which can be specific products or product classifications. |
| Grouping | Options are grouped visually using product features. For example, Hardware, Software. | Components are organized into product component groups. |
| Dynamics | To create dynamic bundles, you must use Filter Product Rules to query specific fields on the Product object. | You can add a product classification component to a bundle. The bundle automatically includes all products tagged with that classification, eliminating the need for complex filter rules. |
| Logic | Product rules, such as Selection, Validation, and Alert, control which options can be selected. | Configuration rules are managed through the Business Rules Engine or Constraint Rules Engine to handle exclusion, requirements, and validation. |

## Migration Mapping

Use this table to map your existing Salesforce CPQ bundle elements to Revenue Cloud structures.

  
| Salesforce CPQ Configuration | Revenue Cloud Equivalent | Migration Logic |
| --- | --- | --- |
| Product Option record | Product Related Component record | Migrate individual option records to Product Related Component records. Define cardinality directly on the component relationship. |
| Product Feature record | Product Component Group record | Features translate to component groups. See [Add Components to a Configurable Product Bundle](https://help.salesforce.com/s/articleView?id=ind.product_catalog_add_components_to_a_configurable_product_bundle.htm&release=264.0.0&type=5 "You can add multiple groups, multiple product components, or one product classification component under a product group in configurable bundles."). |
| Dynamic Bundle or Filter Rule | Product Classification Component record | Instead of creating a rule to filter products, associate products with a classification and add that classification as a single component to the bundle. See [Create a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_product_classification.htm&release=264.0.0&type=5 "A product classification is a template that you use to create products with similar characteristics. Product classifications are the primary tool for assigning attributes to products."). |
| Option Constraints | Constraint Rules Engine or Business Rules Engine | Use Constraint Rules Engine for large and complex product configuration rules and constraints. Use Business Rules Engine for simple product configuration rules. See [Configure Your Products in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_configurator_introduction.htm&release=264.0.0&type=5 "Use the Product Configurator tool to customize the components and attributes of a product so that the final configured product meets the business requirement expectations. Product configuration entails customizing a product to align with the specific requirements of a customer."). |
| Configuration Attribute | Product Attribute | Attributes are defined at the catalog level and inherited by the bundle or specific components. See [Manage Dynamic Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&release=264.0.0&type=5 "Attributes are the key characteristics or properties of products. Define your attributes, and then assign them to your products using product classifications."). |

After you understand about [product structures and attributes](https://help.salesforce.com/s/articleView?id=ind.rev_product_and_attributes_migration.htm&release=264.0.0&type=5 "When migrating from Salesforce CPQ to Revenue Cloud, understanding the way product structures and attributes are defined is critical for a successful transition. Product Catalog Management in Revenue Cloud enables you to consolidate your catalog while simplifying maintenance through an attribute-driven data model."), and product bundles in Revenue Cloud, learn about [product selling models](https://help.salesforce.com/s/articleView?id=ind.rev_product_selling_models_migration.htm&release=264.0.0&type=5 "When migrating from Salesforce CPQ to Revenue Cloud, the method for defining how a product is sold, such as one-time, subscription, or evergreen, changes significantly. Revenue Cloud uses product selling models, decoupling the selling method from the product definition. This shift allows a single Product record to support multiple selling strategies simultaneously, reducing catalog duplication.") before you [migrate product data](https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration_pricebookentries_and_products.htm&release=264.0.0&type=5 "Before you migrate asset data, create Product and Price Book Entry records that the asset data references. Use the composite graph and sObject API to create these records.").