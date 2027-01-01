---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa94320292d86d9527ac5dff44bdde978a1266b3ed6e22b3c3d054e6c79865e
title: Buy Additional Offers Using Guided Selling in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_buy_additional_offers_using_guided_selling_in_mobilesubscription_management_68428.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_buy_additional_offers_using_guided_selling_in_mobilesubscription_management_68428.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be47a53b64ca915cb90b1a2226f419fff0f39c107894841100dffdfbed8c6972
description: Your agents can guide subscribers through the journey of selecting and purchasing additional offers. When an agent launches a guided selling workflow for a subscriber, the agent first checks or skips serviceability. The agent then browses and configures products for the subscriber and proceeds to checkout.
products:
  - Communications
release: "264"
---
# Buy Additional Offers Using Guided Selling in Multiplay Subscription Management (Managed Package)

Your agents can guide subscribers through the journey of selecting and purchasing additional offers. When an agent launches a guided selling workflow for a subscriber, the agent first checks or skips serviceability. The agent then browses and configures products for the subscriber and proceeds to checkout.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

This journey initiates a customer interaction and an interaction topic, and it terminates them at the end of the journey. If payment is completed successfully via the IVR, the agent confirms the purchase, and an order is placed with the pricelist B2C in the order management system.

As an agent, you can shop for additional offers using guided selling by performing the following steps:

1. Use the Interaction Launcher to verify a subscriber and launch the Account 360.
2. Click the Services tab, and then click New Product.
    
    This action launches a guided selling workflow.
3. You can either check serviceability to see if services are offered in the subscriber’s area, or skip it. If you perform the serviceability check, then only serviceable products appear in the Cart.
    
    If you select Check Serviceability:
    
    - Select an existing address or click New Address and enter the subscriber's new address details and click Next. The Serviceability Result page shows Serviceable/Unserviceable. You can click Previous to try checking serviceability for another address.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note
        
        If the services that the subscriber wants are not serviceable, then the subscriber can choose to end the flow and the agent can click Cancel on the Serviceability Result page. Or, they can go ahead and choose different services by clicking Next. If a subscriber wishes to be contacted whenever a service is available in their area, then click Notify Me and enter the product details and the email address of the subscriber. Then click Submit and end the flow by clicking Cancel.
    - Click Next.
    
    If you select Skip Serviceability, you will not be able to check the available services at the subscriber’s location. However, you can visit the catalog to find available plans. Click Next.
4. You can browse, select, and configure products for the subscriber in the Cart tab or the Catalog tab as you have launched the LWC CPQ at this point.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    For more information, see .Create an Order with the Cart in LWC.
5. When you're done, ensure that no errors are found in the cart items, and then click Checkout.
6. If you added billable products to the cart, then the Manage Profile page appears. Select an existing billing profile and click Next. Or, create a new billing profile:
    1. Enter the address details in the Address Details section. If you performed the serviceability check, then this section is auto-populated. You can edit the details if the subscriber requires a billing address other than the one used for the serviceability check.
    2. Select the billing cycle under Select Billing Cycle.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note Selecting and setting billing details is advisable even if no billable products have been added to the cart. This is because the account can be a billing account for purchases made in the future.
    3. Select the billing preference.
    4. Click **Next**.
7. If you added tangible products to the cart, then the Delivery Methods page appears. Select the required shipping option under Manage Delivery.
    
    If you select Shipping:
    
    - Select the required shipping fee option.
    - Select Pick Shipping Address or Add New Shipping Address under Manage Addresses.
    - Click Next.
    
    If you select Pickup:
    
    - Select the pickup date.
    - Select the store.
    - Click Next.
8. On the Review Order page, review the order details, applied adjustments and discounts, applied promotions, and the billing profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    You can also click Edit Order to go back to the cart and add or remove products, and follow the checkout process again.
9. When you're done, click Proceed to pay on the Review Order page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note
    
    If no one time payment is required to be made, then click Next to submit the order and view the order summary.
10. If payment is successful, click Yes and then click Next to place the order.
    
    The order summary appears.
11. Click Finish to exit the workflow and go back to the Account 360.