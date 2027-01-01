---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 548d637ae54e4105807e4ee1cd77aa3b7c119935c6448339c73d5dfd3d9342dd
title: Enable Purchase Quantity Rules for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_products_qr_product2_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_products_qr_product2_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405a0caf001ff55310a48b0630a7831ad6452aece62fecfabbd445a945b1a3b8
description: To make purchase quantity rules available for your store’s products, add the Quantity Rule related list to the Product object’s page layout.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Purchase Quantity Rules for a B2B Store

To make purchase quantity rules available for your store’s products, add the Quantity Rule related list to the Product object’s page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, then select Setup.
2. Select Object Manager, and in the Quick Find box, find and select **Product**.
3. From the navigation sidebar, select **Page Layouts**, and then select **Commerce Product Layout**.
4. From the Commerce Product Layout menu, select **Related Lists**, and drag the **Quantity Rules** related list to the page layout.
5. Save your changes.

After you enable purchase quantity rules, [create and assign](https://help.salesforce.com/s/articleView?id=commerce.comm_products_qr_create_assign.htm&release=264.0.0&type=5 "You can define the minimum and maximum amounts of a product that a customer can buy and the number of products to add with each increase. You can assign a quantity rule to simple products and product variations. Because parent products aren’t sold, they don’t need quantity rules.") them to simple products and product variations.