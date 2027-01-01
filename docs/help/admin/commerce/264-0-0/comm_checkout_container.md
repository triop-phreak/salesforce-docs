---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6c852a9f83df06052d55549c2bfcba88f2964bb0aa4fe231014df05cbdb7d9e
title: B2B Commerce Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_checkout_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_checkout_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee183b54d38799fca3f338fdb26d87f98e18f2d9d7ab6ceacaf5ef955eb9af56
description: Add checkout functionality, including payment, tax, and shipping services, to your B2B store. If you have a B2B store, you can only use custom checkout, also known as B2B checkout. With B2B checkout, you use third-party providers and can customize your store’s checkout UI.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# B2B Commerce Checkout

Add checkout functionality, including payment, tax, and shipping services, to your B2B store. If you have a B2B store, you can only use custom checkout, also known as B2B checkout. With B2B checkout, you use third-party providers and can customize your store’s checkout UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

- **[Configure Checkout for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_custom_checkout.htm&release=264.0.0&type=5)**  
    B2B checkout gives you control over your store’s checkout configuration. You can use third-party apps or Salesforce’s native merchant services for payments, tax, and shipping. You can also extend native merchant services. You can design your own checkout page in Experience Builder with preset layouts, custom sections, and components.
- **[Account Creation for Guest Checkout in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_guest_checkout_account_creation.htm&release=264.0.0&type=5)**  
    If your B2B store allows guests to purchase products, you can configure whether to create a person or business account for the guest upon checkout. As of Winter ’25, person accounts don’t need to be enabled for B2B store guest checkout.
- **[Considerations for Address Autocomplete for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_address_autocomplete.htm&release=264.0.0&type=5)**  
    Customers checking out or entering contact information on the My Account page in a B2B store, a D2C store, or a Pay Now site can enter text in address fields and select possible matches from a picklist. When a customer selects a match from the picklist, their address fields are populated automatically. Get familiar with these considerations for using address autocomplete.
- **[Create Multiple Shipping Profiles for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_multiple_shipping_profiles.htm&release=264.0.0&type=5)**  
    Create multiple shipping profiles to categorize products. After you set up the shipping profiles, you can define shipping rules based on different zones for each profile. Assign rates based on order value or delivery group weight to meet your store's specific needs. For example, Emma owns a home decor store with a wide range of products. She creates different shipping profiles based on shipping zones and rates. One profile is for light items like wall art and candles, with affordable rates. Another profile is for heavy items like sofas and dining tables, with higher rates to cover professional delivery. By doing this, Emma can manage shipping costs more efficiently.
- **[Manage Shipping Zones and Rates for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&release=264.0.0&type=5)**  
    Organize countries with similar shipping costs into shipping zones. A zone can include countries with different currencies. For each zone, you can set shipping rates based on the monetary value of the order or by weight.
- **[Disable Shipping for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_turn_off_shipping.htm&release=264.0.0&type=5)**  
    If you’re using managed checkout or native Salesforce shipping for custom checkout, you can turn off shipping for stores that don’t ship physical products. Turn off shipping for stores offering digital goods, service subscriptions, or in-store pickups.
- **[Set Up Gifting for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_configure_gifting_for_commercestore.htm&release=264.0.0&type=5)**  
    Enable gifting options for your store. Add gift messaging and gift wrapping features to offer personalized services to your customers.
- **[Order Templates in a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_b2b_ordertemplates.htm&release=264.0.0&type=5)**  
    Buyers can save products and entire carts to order templates, then add those templates to a cart for faster repeat orders. Saved products keep their selected configurations, including configured bundles, quantities, and subscription selections.
- **[High Order Volume for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_preparing_for_high_scale_order_processing.htm&release=264.0.0&type=5)**  
    Starting in Summer ’24, the High Scale Orders feature is enabled by default during checkout for new B2B and B2C stores created with the LWR template. However, some initial setup is needed to ensure that the High Scale Orders feature is fully enabled. In addition, developers must understand how this feature can affect their Apex code. The High Scale Orders feature isn’t supported for B2B Commerce Aura stores.
- **[Manage Pending and Failed Orders in B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_managependingandfailedorders.htm&release=264.0.0&type=5)**  
    Provide transparency to buyers and automate post-order cleanup when orders encounter issues after checkout. Display pending and failed states in buyer account pages, release reserved resources, reverse payments, and notify buyers automatically over email for failed orders.
- **[Resolving Asynchronous Order Failures in B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_async_processing_overview.htm&release=264.0.0&type=5)**  
    B2B stores created with the LWR template in Spring ’23 or later process orders asynchronously. Asynchronous order processing improves store performance and responsiveness. However, when an order is processed asynchronously, the store can sometimes generate failed orders (PlaceOrderFailed exceptions). To handle these exceptions, you give the Commerce admin access to the Process Exception object and activate the Retrigger Place Order flow.
- **[Improve Cart Processing for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_cart_processing_container.htm&release=264.0.0&type=5)**  
    Increase cart size limits to process larger orders. Speed up shopping with faster add-to-cart. Let customers add duplicate items to their cart.

#### See Also

- [Payment Methods for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.payments_types.htm&language=en_US)