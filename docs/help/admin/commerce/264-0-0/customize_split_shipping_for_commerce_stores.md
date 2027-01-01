---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 859eec5ea22eb8e847427091516ad1133e271cf9e8b0dd5d4a4daf1bc32e558a
title: Customize the Split Shipping Page in a B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/customize_split_shipping_for_commerce_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.customize_split_shipping_for_commerce_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d5240f2ad560391378df37e24320946a4aa4f5a8e261d1707e25e1e13d44d3b
description: After you enable shipping to multiple addresses, use Experience Builder to customize how you collect split shipment details from your customers on the Split Shipment page of a B2B store. You can’t use split shipping with digital or subscription products.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Customize the Split Shipping Page in a B2B Commerce Store

After you enable shipping to multiple addresses, use Experience Builder to customize how you collect split shipment details from your customers on the Split Shipment page of a B2B store. You can’t use split shipping with digital or subscription products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before customizing split shipping, enable it for your store. See [Enable Shipping to Multiple Addresses for Custom Checkout](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_split_shipping_for_commerce_stores.htm&release=264.0.0&type=5 "Let customers ship items in one order to multiple addresses in a B2B store or a Pay Now site. At checkout, customers can split a single cart into multiple shipments. You can’t use split shipping with managed checkout or with digital or subscription products.").

Split shipping doesn’t work with legacy checkout components. If you haven’t updated your Checkout page with the latest components, see [Set Up the Checkout Page](https://help.salesforce.com/s/articleView?id=commerce.comm_edit_checkout_sections_for_a_b2c_store.htm&release=264.0.0&type=5 "Use a preset layout and customize its components, or design a layout using sections and components to guide customers through the checkout process in a B2B store.").

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, go to the Checkout page to customize the split shipping button.
    
    The button opens the Split Shipment page where customers can split the cart items and enter the delivery addresses. To change the button name, edit the Shipping Address component. If you don’t see the Ship to Multiple Addresses button in the Shipping Address component, refresh the page. If you still don’t see it, remove the Shipping Address component and then add it back to your page.
    
    For guest users, the Ship to Multiple Addresses button appears after the user enters an address. For registered users, the button is always shown because their default address is saved.
4. On the Split Shipment page, add the Split Shipment Layout component if it isn’t already added. This component contains the Split Shipping Header, Split Shipping Cart Item, and Cart Summary components.
5. Click the **Split Shipping Cart Item** component to customize it.
    1. In the product details section, select what to show for each cart item. You can select only one option.
        
        If you want to show product variants, deselect **Show product image**. If you selected **Show SKU** but want to show product variants instead, deselect it and then deselect **Show product image** again.
    2. (Optional) To collect a phone number, in the address form settings, select **Show shipping phone number**.
        
        (Optional) If you select **Require shipping phone number**, even customers with saved contact information can’t check out until they add a shipping phone number.
6. Preview and publish your changes.