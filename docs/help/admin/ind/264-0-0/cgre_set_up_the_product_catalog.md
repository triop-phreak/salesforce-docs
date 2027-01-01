---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 731dd65e72b9d74561518b876a837cbb4f8d1e6d15dfe35dda67b09ddffd821a
title: Set Up the Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_set_up_the_product_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_set_up_the_product_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 477c69dc5a99bbb854bedde0631fced2bf35e017c3dcd38406ddfbd9d7df9dec
description: Create the catalog, categories, products, and units of measure before assigning products to assortments.
products:
  - Consumer Goods
release: "264"
---
# Set Up the Product Catalog

Create the catalog, categories, products, and units of measure before assigning products to assortments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

1. From the App Launcher, find and select **Catalogs**, and then click **New**.
2. Enter a catalog name and save your changes.
3. In the Product Catalog Qualifications related list, click **New**.
4. Select an IOU, an effective from date, and an effective to date, and save your changes.
5. Qualify the catalog for each IOU that uses it, and set the qualification dates.
6. From the App Launcher, find and select **Unit of Measure**, and then click **New**.
7. For each UOM, specify its code, type, and conversion factor, and then save your changes.
8. From the App Launcher, find and select **Categories**, and then click **New**.
9. Create the product category, starting with the top-level categories. Add child categories under their parent categories and specify their display order.
10. From the App Launcher, find and select **Products**, and then click **New**.
11. Enter a product code and name. Add a short description, product short code, GTIN, and product family as needed. Define product family values before selecting a product family.
12. Associate each product with its categories, and designate its primary category.
13. From the App Launcher, find and select **Product Internal Organization Unit**, and then click **New**.
14. Associate each product with the IOUs where it's available. Select its lifecycle phase and mark it as qualified.
15. Create product units of measure by specifying the units in which the product is sold or counted.
    
    - Select the base unit and default order unit.
    - Add a unit-specific GTIN if needed.
    - For Usage Type, select Retail.
16. Give users access to the product fields they need, including fields displayed in the mobile app.