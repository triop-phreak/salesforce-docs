---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f756da7c9d098350865ffbd6ac61b068805e93507078144094258870cb9e6fe
title: Enable Duplicate Cart Items for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_enable_duplicate_cart_items_for_commerce_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_enable_duplicate_cart_items_for_commerce_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 483edcee24748486a8c484d3a0b0ff0c96d3ecb71114b55d7d526fa23b379d2d
description: Let customers add duplicate cart items to their carts, instead of increasing the quantity of a single cart item.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Duplicate Cart Items for a B2B Store

Let customers add duplicate cart items to their carts, instead of increasing the quantity of a single cart item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Enable duplicate cart items.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Developer Console**.
2. From Debug, click **Open Execute Anonymous Window**.
    
    An Apex editor window opens.
3. Copy this code snippet into the Apex editor window.
    
    ```javascript
    ID storeId = '0ZExx0000000000000'; // !! REPLACE WITH YOUR STORE ID !!
    
    WebStore store = [ select id, OptionsDuplicateCartItemsEnabled FROM WebStore WHERE id = :storeId LIMIT 1];
    store.OptionsDuplicateCartItemsEnabled = true;
    update store;
    ```
4. Replace the store ID with your 18-character ID.
    
    You can find your ID in your store’s home page URL. It begins with “webStoreId=”.
    
    ![Webstore ID highlighted in a store URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_webstore_ID.png)
5. Execute the code, and return to your store’s home page.