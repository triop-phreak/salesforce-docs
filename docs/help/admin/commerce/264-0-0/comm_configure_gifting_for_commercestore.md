---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 148bd2321812d5555ecffbe693e649c08c1299b00e4f48e604077d8aef336b4c
title: Set Up Gifting for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_configure_gifting_for_commercestore.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_configure_gifting_for_commercestore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84350a28eb31979791c3d820b174fbd47bce4aa1a3e5aeef58955be3a1e6fc0f
description: Enable gifting options for your store. Add gift messaging and gift wrapping features to offer personalized services to your customers.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Gifting for a B2B Store

Enable gifting options for your store. Add gift messaging and gift wrapping features to offer personalized services to your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If you have a store created before Summer ’25, make sure you complete step 1 to update the checkout page.

1. To update the checkout component.
    1. From the store home page, select the store from the dropdown menu.
    2. Select **Website Design**, and then click **Experience Builder**.
    3. For stores with custom checkout, add the Gifting component from the Components dropdown to the checkout page.
    4. For stores with managed checkout, delete the checkout page. Drag and add the checkout from the page dropdown.
    5. Publish the site.
2. In the navigation sidebar, select a store from the store dropdown.
3. Select **Settings** | **Checkout**.
4. Enable **Gifting**.
5. Select **Gift Messaging** and **Gift Wrapping** features for your store.
    
    If Gift Wrapping isn’t available in your store, your Salesforce admin must enable the read and edit access for the Product Purpose field.
    
    1. At the top of the page, click ![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png)and select **Setup**.
    2. In the Quick Find box, enter and select **Profiles**.
    3. Click **System Administrator**.
    4. Click **View** next to Products in the Field-Level Security section.
    5. Click **Edit**.
    6. Select Read and Edit access checkboxes for Product Purpose field.
    7. Click **Save**.
    
    ![Enable gifting options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_gifting_merchant_setup.png)
6. If you enable Gift Wrapping, click Create Gift Wrap to add the gift wrap option to your store.
7. Add gift wrap product details and click **Save**.

When a customer checks out, the gifting options show up on the checkout page.

![Gifting at checkout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_gifting_buyer_side.png)

#### See Also

- [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US)