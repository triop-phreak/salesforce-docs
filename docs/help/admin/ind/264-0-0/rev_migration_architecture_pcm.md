---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ec8ab21c9ba467c9886a31b9735646101bd8b4ffbf178b5d6627af110e809c1
title: Product Catalog Architecture Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_architecture_pcm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_architecture_pcm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74664f8f46499906d797dc6baac41de6571a3850c8731a6b0088d578ee4e589d
description: One of the key architectural decisions in the migration is the approach to the product catalog.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Architecture Changes

One of the key architectural decisions in the migration is the approach to the product catalog.

## Rationalize Products in CPQ Through Configuration

In Salesforce CPQ, you can avoid catalog bloat by implementing a rationalized product model that uses configuration attributes and global attributes to manage variations like color and memory on a single product.

## Streamline Catalogs in Revenue Cloud with Advanced Architecture

In Revenue Cloud, you can streamline category management by using product classifications and product selling models. This architecture enables a clear distinction between the commercial catalog, which includes the customer-facing products optimized for the sales experience, and the technical catalog, which handles the underlying fulfillment logic and downstream system requirements.

## Rationalize Product Catalogs

Catalog rationalization isn’t just a technical activity. It requires your product, pricing, and sales operations teams to agree on a new commercial taxonomy. Your team may also need to update downstream integrations based on the rationalized catalog. Define your product classification hierarchy early, ideally before technical configuration begins.

A common learning from early implementations is that inconsistent attribute naming across business units can require significant rework later. For example, one unit might use Storage: 1TB while another uses Disk: 1000GB. Establish a single classification taxonomy before configuration work begins.

## Use Guided Product Selection in Revenue Cloud

[Guided product selection](https://help.salesforce.com/s/articleView?id=ind.product_catalog_guided_product_selection.htm&release=264.0.0&type=5 "Close deals faster and smarter with Guided Product Selection. By using a series of targeted questions accessed through the Guide Me button on your product lists, you'll instantly uncover exactly what your customers need.") replaces guided selling in CPQ, enabling sales reps to navigate complex product catalogs through configurable, step-by-step selection flows without custom development.

## Technical Considerations

Migrate your product catalog before any transactional data. The product catalog is a dependency for all downstream migration activities.

- Make sure that your attribute taxonomy is consistent. Run a normalization pass on attribute values to identify duplicates and inconsistent naming across product lines or business units.
- Validate all bundle hierarchies for circular dependencies.
- Create product selling models and product selling model options for each product's selling motions.

After you make the required architecture and technical changes, understand the [automation level of your product catalog](https://help.salesforce.com/s/articleView?id=ind.rev_migration_transaction_data_automation_scope.htm&release=264.0.0&type=5 "Use this table to understand the level of automation for each data component during migration, and the data component that requires manual effort or expert review.") and then [migrate your product data](https://help.salesforce.com/s/articleView?id=ind.rev_product_migration.htm&release=264.0.0&type=5 "Migrating your product catalog from Salesforce CPQ to Revenue Cloud is more than a data transfer. It's an architectural evolution from a metadata-heavy configuration to an attribute-driven model. By transitioning to Revenue Cloud, you can eliminate catalog bloat, simplify bundle maintenance, and decouple how a product is defined from how it is sold.").

#### See Also

- [Build Your Product Catalog in Revenue Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&language=en_US)
- [CPQ Product Types](https://help.salesforce.com/s/articleView?id=sales.cpq_types_of_products.htm&language=en_US)