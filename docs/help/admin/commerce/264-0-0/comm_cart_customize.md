---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8460b2261ee750ab75b41c3e7d3ba7d1ef36b0643ac561a6ddc9d6370bf7670
title: Design the Cart Page in a B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_cart_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_cart_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1427112528351f0573f50c08865ae8ed3cef6c6fb805fc42f753f79ee4c6a032
description: The Cart page is where customers can review their order before checking out in a B2B store. In Experience Builder, you can customize the page to show line item details, total costs, and savings. You can also style the checkout button and add a field for customers to enter coupon codes.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Design the Cart Page in a B2B Commerce Store

The Cart page is where customers can review their order before checking out in a B2B store. In Experience Builder, you can customize the page to show line item details, total costs, and savings. You can also style the checkout button and add a field for customers to enter coupon codes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note For stores created after Spring ‘25, when cart item quantities are updated, the Cart page clears to recalculate. As a result, customers see a blank page with a loading spinner before the Cart page reloads.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, go to the Cart page.
4. Customize the Cart component.
    
    The Cart component contains the Cart Items component, along with an empty state that shows when the customer has no items in their cart.
5. Customize the Cart Items component.
    
    The Cart Items component shows the products in the cart, along with the related details that you want to include. If your store was created before Winter ’25, pagination doesn’t show on a live storefront. If you encounter this issue, replace the Cart Items component with the new component.
    
    1. To add a button so that customers can delete a line item from their cart, select **Show remove item option**.
    2. To show the total price for each line item, select **Show line item total**.
    3. To customize how customers navigate multiple cart line items, select a Cart Item Pagination option.
        
        The Scroll option presents an accessibility limitation. For keyboard users, there isn’t a link to exit the cart items list. To exit the list, keyboard users must continue through the list to get to the bottom, or backtrack to the top of the list.
    4. In the Product Details section, select which information to show for each line item.
    5. In the Price Per Unit section, select whether to show the price per unit and customize the style.
    6. In the Original Price and Actual Price sections, select which prices to show and customize the style.
        
        The original price is the base price from the store’s price book. The actual price is the final price for the current customer. If the original price is higher than the actual price, it’s crossed out.
    7. In the Promotion Details section, select whether to show the available promotions for a line item and customize the style.
    8. In the Quantity Selector section, select whether to show the quantity selector and label. Edit the text for the quantity selector rules. Quantity rules apply only in B2B stores.
6. Customize the Cart Summary component.
    
    The Cart Summary component shows a list of total costs and savings in the cart. The subtotal line includes the total for all cart items and any item-level promotions applied to individual products. The promotions field includes only cart-level promotions applied to the total transaction. All promotions are displayed below the cart summary.
    
    1. In the Cart Summary properties, select which information you want to show.
    2. If your store tax type is Gross, select whether to show a note that tax is included.
    3. In the Style section, edit the design properties.
7. To show a coupon field and a list of applied promotions, customize the Coupons and Applied Promotions components. These components are contained in the Promotions component.
8. (Optional) If you want to show approaching discount alerts, add the Approaching Discounts component.
9. Customize the Checkout Button component.
    
    By default, the Checkout Button component is inside a Sticky Container component, so the checkout button remains on screen during mobile scrolling.
10. (Optional) If you have Salesforce Payments and you want to provide digital wallet payment options, add the Express Checkout component. If your store uses Omnichannel Inventory or a third-party inventory service, orders placed using express payment options fail. Express Checkout payment options don’t support inventory checks.
    
    Express Checkout supports Apple Pay, Amazon Pay, Google Pay, PayPal, and Venmo. In the component properties panel, enter a payment method set key, and make other customizations as needed. Express Checkout doesn’t support split shipping or subscriptions.
11. Preview and publish your changes.

To show a cart preview and enable checkout from other pages in your store, customize the Cart Badge component. See [Enable Cart Preview and Checkout from the Cart Icon in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_cart_badge_mini_cart.htm&release=264.0.0&type=5 "Let customers go to the Cart page, preview their cart, or complete their purchase on any page in your B2B store by including a mini cart display. In Experience Builder, customize the Cart Badge component to add these features.").

#### See Also

- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&language=en_US)
- [Customize the Payment Section of Checkout in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_payments.htm&language=en_US)