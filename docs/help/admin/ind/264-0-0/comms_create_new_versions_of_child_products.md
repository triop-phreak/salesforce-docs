---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26bdbe371f4d4b7a1b3e692a14dd7f8c16922586ca46b7eec2824a7585a60fc9
title: Create New Versions of Child Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_new_versions_of_child_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_child_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7492b633a62590e022d535cd53a86a6b363862d42ce8fd8468ac269c64b6aaf7
description: As with a root level (parent) product, a child product can have its own lifecycle and any number of versions. A new version of a child product is listed in the product structure. Creating a new version of a child product does not create a new version of the parent.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create New Versions of Child Products

As with a root level (parent) product, a child product can have its own lifecycle and any number of versions. A new version of a child product is listed in the product structure. Creating a new version of a child product does not create a new version of the parent.

For example, an Internet bundle has two subproducts: an Internet plan and an email service. You can enhance the Internet bundle parent product by adding a third child product named _Security Services_. In that case, you create a new version of the Internet bundle parent, or root, product to add a third child product.

You may want to offer this new product version with the Security Services child product to new customers only, not existing customers. You can accomplish this using the versioning feature.

You may also want to create a new version of the email plan child product because you added a new attribute to the email plan. In this case, you would create a new version of the email plan that is embedded within the bundle. The parent or children themselves are not cloned, but only product child items (PCIs) associations are cloned.

If you add a product bundle to an order, based on the reference date, the appropriate version of a child product is available, and only that version of the child product is added. The reference date differs depending on whether it's a quote, opportunity, or order.

See [Versioning Reference Dates](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_reference_dates.htm&release=264.0.0&type=5 "For versioned products, reference dates determine which product version to use and affect the product structures. The reference dates and their use vary by object and business process. The availability of products is not based solely on the Versioning Start and End dates.").

1. In the Structure view, click the child product.
    
    ![Highlight of the icon to show the details for a child product in a bundle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_product_structure_open_child.png)
    
    The detail page for the child product opens.
2. Click **New Version**.
3. In the New Version dialog, enter a version label for the new version.
4. Select the start and end dates for the new version.
5. Click **Save**.

The parent-child product and any of the child product’s children are cloned. The product structure is also cloned.

In the child product detail page, the newly cloned version has a label that indicates the latest version number.

Existing customers can remain on the current version of the product, and, depending on the versioning start and end dates for the versions, new customers receive the newer version.

You can delete an unreleased version of a child product object.