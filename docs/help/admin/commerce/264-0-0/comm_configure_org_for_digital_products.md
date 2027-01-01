---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f21d3e25c2072f4a62660f5c1eaac01211a9eaa24cddc20eed81b67927c54da9
title: Configure Your B2B Commerce Org to Support Digital Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_configure_org_for_digital_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_configure_org_for_digital_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bacbeae7ef2c487a81affbc67c60782d44424a40f73a1ab04149a99a8b22089b
description: Add digital products to your store, such as downloadable cookbooks, e-books, music files, or software. To do this, you must configure the page layout for the Product object to include the Shipping Charge Not Applicable field.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Your B2B Commerce Org to Support Digital Products

Add digital products to your store, such as downloadable cookbooks, e-books, music files, or software. To do this, you must configure the page layout for the Product object to include the Shipping Charge Not Applicable field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Products Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You have to be a Salesforce admin to complete these steps.

1. At the top of the page, click ![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png)and select **Setup**.
2. In the Quick Find box, enter and select **Profiles**.
3. Click **System Administrator**.
4. Click **View** next to Products in the Field-Level Security section.
5. Click **Edit**.
6. Select Read and Edit access checkboxes for the Shipping Charge Not Applicable field.
7. Click **Save**.
8. Click **Object Manager** and select **Product**.
9. Click **Page Layouts** and select **Commerce Product Layout**.
10. Drag the Shipping Charge Not Applicable field to the Product Detail section.
11. Save your changes.

A checkbox for Shipping Charge Not Applicable is now available when you create a product. See [Add a Product to a B2B Commerce Store from the Workspace](https://help.salesforce.com/s/articleView?id=commerce.comm_products_create.htm&release=264.0.0&type=5 "Add a product to up to five categories. The product can include variations such as color and size. You can also add digital products, which can be excluded from shipping calculations.")

#### See Also

- [Add a Product to a Commerce Store from the Workspace](https://help.salesforce.com/s/articleView?id=commerce.comm_products_create.htm&language=en_US)