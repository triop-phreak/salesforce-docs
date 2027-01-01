---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d8d4a2228275d4d9bc59a69f88cbe3b0dfc8a19db12a4fd4f8e036861a104aa
title: Search Products for Price and Availability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comm_b2c_search_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_b2c_search_products.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35a04cbb4dc7711b81a7d2aeb067be4d77c721850e859e8ac2caef50d91c2047
description: Find products in your catalog that are missing prices or out of stock by using the new Price and Inventory filters in Advanced Search. You can also search for products that have prices or are in stock.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Search Products for Price and Availability

Find products in your catalog that are missing prices or out of stock by using the new Price and Inventory filters in Advanced Search. You can also search for products that have prices or are in stock.

**Where:** This change applies to B2C Commerce, and is available only in developer, sandbox, and staging instances.

This feature isn't available if:

- You have more than 2.4 million products in the catalog
- The number of products in the larger catalog when multiplied by the number of sites is greater than 10 million

If this feature is disabled in your instance because of these restrictions and you want to enable it, contact your account executive.

**How:** In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Products**. Click **Advanced**, and in the Related Information section, select values for the Price and Inventory fields.

![Use the Price and Inventory filters in Advanced Search.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/commerce/rn_comm_b2c_search_products.png)

#### See Also

- [_Salesforce Help_: Find a Product Using Advanced Search](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_advanced_product_search.htm&language=en_US)