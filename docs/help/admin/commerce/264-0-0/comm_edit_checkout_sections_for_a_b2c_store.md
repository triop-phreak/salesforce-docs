---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb3d26821a934780b9cacc71533b471513c1b2f86228edb4d5d0e23563ac6ad5
title: Design the Checkout Page in a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_edit_checkout_sections_for_a_b2c_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_edit_checkout_sections_for_a_b2c_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15ddde85b2e1f4cdc8c1013af0411540af75de2f01f6d936552d333379cfb0ef
description: Use a preset layout and customize its components, or design a layout using sections and components to guide customers through the checkout process in a B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Design the Checkout Page in a Commerce Store

Use a preset layout and customize its components, or design a layout using sections and components to guide customers through the checkout process in a B2B store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

If your B2B store was created with the Aura template, use flows to edit checkout. See [B2B Commerce Checkout Flow](https://developer.salesforce.com/docs/atlas.en-us.b2b_b2c_comm_dev.meta/b2b_b2c_comm_dev/b2b_b2c_comm_setup_checkout_flow.htm).

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Website Design**, and then click **Experience Builder**.
3. In Experience Builder, select the **Checkout** page.
    
    If you have a new D2C store, the checkout page displays the Checkout Layout: Salesforce component. This component is locked, and you can’t customize it. To design your own page, first remove this layout.
    
    If you have an existing store without a Salesforce Payments license, your checkout page might be blank. Go to the next step to add layouts or components.
    
    If you have a store created before the Winter ’24 release, you can replace legacy components. Legacy components are still supported, but they don’t support new Commerce features. When you replace legacy components, you can’t add them back.
    
    If you have a B2B store with Guest Checkout enabled, you must replace the legacy components. Otherwise, email verification fails at checkout.
4. Add a preset layout. The checkout layouts include the necessary components for an optimized checkout experience.
    
    If you prefer to design your own layout, use sections. The Checkout Section component contains a heading, an Action button, and content space for components. You can add and remove sections, and add or remove components within a section. You can’t add a promotion section to a custom layout.
    
    1. From the component menu, drag a checkout layout onto your page.
        
        The one-page layout displays all checkout sections and forms on a single page. The accordion layout contains sections that expand and collapse as a customer completes the checkout steps. To change the navigation button label for each section, customize the Action Button component.
    2. If your store was created before the Winter ’24 release, add the Place Order Button and Checkout Error Notification components to your layout component.
        
        The Checkout Notification component is required to show errors to customers during checkout. Add only one Checkout Notification component to the page regardless of any error configurations you’ve made to any checkout sections in your store. If you have more than one component on the page, customers see multiple windows for notifications.
    3. To show Promotions and the option to enter coupons in Cart Summary, on the layout component, select **Show the checkout summary column**.
5. If you're using the One-Page layout or Accordion layout, enable the Checkout Summary component.
    1. To open your layout's component settings, click the **Checkout Layout: One-Page** or **Checkout Layout: Accordion** component on your page.
    2. To show a summary of cart information including price, promotions, and cart items that pins to the right side of the screen, select **Show the checkout summary column**.
    3. To show a collapsible list of cart items for mobile checkout, select **Show expandable cart items by default**.
    4. Edit the Expandable Summary Heading for Mobile label.

#### See Also

- [Customize the Payment Section of Checkout in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_payments.htm&release=264.0.0&type=5 "After you set up your payment service provider, use Experience Builder to customize how you collect payment and billing details from your customers during checkout in a B2B store.")
- [Customize the Shipping Section of Checkout in a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_customize_shipping.htm&release=264.0.0&type=5 "After you set up your shipping calculation service, use Experience Builder to customize how you collect shipping details from your customers during checkout in a B2B store.")
- [LWR Store Components](https://help.salesforce.com/s/articleView?id=commerce.comm_components.htm&release=264.0.0&type=5 "B2B stores created with the unified Commerce Store template share the same Commerce components in Experience Builder.")