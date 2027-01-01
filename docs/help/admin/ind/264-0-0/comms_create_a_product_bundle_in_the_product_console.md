---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ceed6632f0ec3747883ddaf6db7b95c8b0bca50832884b00e475a79caf6427
title: Create a Product Bundle in the Product Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_product_bundle_in_the_product_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_product_bundle_in_the_product_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2b5221d973d4e1be289e98cf56adee86aa04d724cccfa3ca9e0f4bf62d8a755
description: Creating a product bundle as an offer involves creating the structure of the bundle, including the main product and the product child items that comprise the bundle offer.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Product Bundle in the Product Console

Creating a product bundle as an offer involves creating the structure of the bundle, including the main product and the product child items that comprise the bundle offer.

1. In the Console’s tab navigation bar, click **Dashboard**.
2. Under Product Management next to Product, click the **+** icon.
    
    ![The plus symbol highlighted for adding a product from the Product Structure facet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_product_structure.png)
3. In the New Product dialog, enter information for the following:
    
    - Object Type
    - Product Name
    - Specification Type
4. Click **Save**.
5. Click the **General Properties** facet and enter the following:
    
    - Product Code
    - Product Description
    - Status: Active
    - Orderable: ✓
    - Active: ✓
    - Effective Date
6. Click **Save**. A green _Product saved!_ success message appears.
7. Click the **Product Structure** facet. This allows you to create the structure of the product bundle.
8. Click the **Add** icon to add a product child item (PCI) to the product bundle.
9. Enter the following GENERAL PROPERTIES information:
    
    - Child Product: Use the lookup dialog to select the child product.
    - Relationship Type
    - Sequence: This value determines the order the child products will appear in the bundle. Use a sequence such as 10, 20, 30 to ensure additions can be easily inserted.
10. In the Cardinality section, enter the following information:
    
    - Min Quantity: Determines the minimum quantity required for a valid order.
    - Default Quantity: Determines the default number of child products to include in the bundle when it is added to the cart.
    - Max Quantity: Determines the maximum quantity required for a valid order.
11. The [Virtual Item flag](https://help.salesforce.com/s/articleView?id=ind.comms_types_of_products_in_a_bundle_in_epc.htm&release=264.0.0&type=5 "When adding products to a bundle, you can mark them as optional, required, or virtual."), when checked, makes the product item not assetizable. This is customarily used as a grouping mechanism, and to set cardinality for the parent product nodes.
12. To enable a Search Item dialog in the cart’s line items pane, select the **Collapse Hierarchy** flag.
    
    Agents or customers can search items within the bundle and then add additional products to the bundle.
    
    This is intended for use with very large product bundles. For example, at run time, when you type in the name of the mobile handset that you are looking for in the search item dialog box, if the **Collapse Hierarchy**flag is set to True, the product bundle displays all the mobile handset items in a drop-down list as suggestions for you. This is useful as the Mobile handset product bundle may be large and can have several items.
13. Click **Save**.
14. Click the Add icon next to the parent product.
15. Using the steps above, add child products to the bundle.