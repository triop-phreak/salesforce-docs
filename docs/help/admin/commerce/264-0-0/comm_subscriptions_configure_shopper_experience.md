---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 355596d0a986a347e45681ceb708eb553d3259061ca35e1011121a13e2ae8513
title: Configure Subscription Shopping in a Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscriptions_configure_shopper_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscriptions_configure_shopper_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11fcef0efce9d1f94c35dc26f5728a679a67340b0dae786d69dc17b9955d6a7a
description: In Experience Builder, customize your B2B store pages so that shoppers can purchase subscription products and manage their active subscriptions from their profile.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure Subscription Shopping in a Commerce Store

In Experience Builder, customize your B2B store pages so that shoppers can purchase subscription products and manage their active subscriptions from their profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: B2B Commerce</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Watch the video to help you configure subscription shopping for your store.

If you can’t watch the video in full screen, open the video on a new tab: [Configure Subscription Shopping](https://play.vidyard.com/Yaf5gABwiMWesyVWBKh3Wi).

1. In the navigation sidebar, select a store from the Store dropdown.
2. Click **Experience Builder**.
3. On the Product page, add the Subscriptions component.
    
    You also need up-to-date versions of the Product Detail Purchase Options and Product Set components. If you’re not sure if the latest versions of these components are in your store, replace your components with the versions from the component menu.
4. Update the Checkout page.
    1. To make sure that you’re using the latest version of the Checkout Layout: One-Page component, replace it with the new version from the component menu.
    2. Drag and drop the Subscription Policy component under the Place Order section.
    3. Replace the Payments component with the Salesforce Payments component. Your store must use Salesforce Payments to sell subscription products. See [Salesforce Payments](https://help.salesforce.com/s/articleView?id=commerce.payments_product_intro.htm&language=en_US).
5. On the Search Page, customize how the subscription option label for a product displays in search results.
    1. Select the Results component.
    2. In the Results display section, edit the Subscription Option Text label.
6. On the My Profile Page, add a menu item and page so that shoppers can view and manage their subscriptions.
    1. Select the Navigation List Menu component.
    2. Click **Edit Default My Account Menu**.
    3. Click **Add Menu Item**.
    4. Enter a name for the menu item. For example, “Subscriptions” or “My Subscriptions.”
    5. For Type, select **Site Page**.
    6. For Page, select **Subscriptions**.
    7. Click **Save Menu Item**.
7. To support updating saved payment methods on your store’s subscription page, configure the same payment method set key on the Subscriptions page that you use on the Saved Payment Methods page.
    1. From the Pages list, open the **Add Payment Methods** page.
    2. Select the **Add Payment Method** component on the page.
        
        If the component is not already added to the page, drag and drop the component from the Components list.
    3. In the Settings tab, select a key for the Payment Method Set Key field.
    4. Copy the key value for your reference.
    5. From the Pages list, open the Subscriptions page.
    6. Select the **List Repeater** component.
        
        If the component is not already added to the page, drag and drop the component from the Components list.
    7. In the Settings tab, select the same key that you used for the Add Payment Methods page.
    8. From the Pages list, open the **Saved Payment Methods** page.
    9. Select the **Saved Payment Methods** component.
        
        If the component is not already added to the page, drag and drop the component from the Components list.
    10. In the Settings tab, select the same key that you used for the Add Payment Methods page.
8. Preview the site and publish your store.

#### See Also

- [Website Design for Commerce Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_customize_template.htm&language=en_US)
- [Use Experience Builder to Design a Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_experience_builder.htm&language=en_US)