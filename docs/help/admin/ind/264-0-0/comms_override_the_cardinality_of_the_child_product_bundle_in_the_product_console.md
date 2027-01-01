---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55af2335cbeb5335c8cff06c1a923cda59f6e93196d32bc462a5414eeb4e232e
title: Override the Cardinality of the Child Product Bundle in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_override_the_cardinality_of_the_child_product_bundle_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_override_the_cardinality_of_the_child_product_bundle_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6401d4d21425c9f419bc3ab4c6a3d8e9a8b213c89fe3930123591be83a075d94
description: You can override product cardinality in a bundle. Cardinality overrides must be equal to or greater than the minimum and maximum limits set by the original cardinality.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Override the Cardinality of the Child Product Bundle in the Product Console

You can override product cardinality in a bundle. Cardinality overrides must be equal to or greater than the minimum and maximum limits set by the original cardinality.

For example, if the minimum original quantity is 2, you cannot create a minimum override quantity of 1; the override must be greater than or equal to 2.

1. In the product structure window, expand the product bundle by clicking the toggle arrow.
2. Click in the white space of the line for a product child item. Do NOT click the product name link because that opens the product record.
    
    The product child item window appears on the right. Notice the existing CARDINALITY settings that were set when the product child item was added to the main product bundle.
3. Click **Override Mode**.
4. Click **Create Override**.
    
    Cardinality overrides must be equal or greater than the minimum and maximum limits set by the original cardinality. For example, if the minimum original quantity is 2, you cannot create a minimum override quantity of 1; the override must be greater than or equal to 2.
5. In the override value fields, change the values for Min Quantity and Max Quantity.
6. Click **Save**.

- **[Exclude a Product Child Item from the Product Bundle in the Product Console](https://help.salesforce.com/s/articleView?id=ind.comms_exclude_a_product_child_item_from_the_product_bundle_in_the_product_console.htm&release=264.0.0&type=5)**  
    You can exclude a product child item from a product bundle.