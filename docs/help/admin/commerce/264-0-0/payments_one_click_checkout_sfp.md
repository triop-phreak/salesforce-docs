---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7d85d5894939b4f64a159275c75752fecdb3ffa42bb73e7322122aa163530c6
title: Set Up One-Click Checkout for a D2C Store That Uses Custom Checkout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_one_click_checkout_sfp.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_one_click_checkout_sfp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f15c415980c44483137f325debb34cc54ac0a0aa3106ea389384d729749c43dc
description: One-click checkout is not available by default with custom checkout, but you can configure it by adding a component to the Checkout page.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Set Up One-Click Checkout for a D2C Store That Uses Custom Checkout

One-click checkout is not available by default with custom checkout, but you can configure it by adding a component to the Checkout page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png) and select **Setup**.
2. In the Quick Find box, find and select **All Sites**.
3. For the site you want to update click **Workspaces** and select the **Administration** tile.
4. Select **Login & Registration**, and enable these settings.
    1. Under Registration Page Configuration, allow customers and partners to self register.
    2. Under Universal Registration, allow self-registration and passwordless login using the Universal Registration API.
    3. Save your changes, and exit Setup.
5. Go to the store home page, and select the store from the Store dropdown menu.
6. Select **Website Design**, and then click **Experience Builder**.
7. From the Pages menu, select **Checkout**, and then click in the Contact Information section of the page to reveal the properties.
8. Select **Enable passwordless login**.
9. From the Components panel, drag the User Registration component onto the Checkout page.
    
    Registered customers can now use one-click checkout. Customers always have the option to check out as a guest and reenter their information.

#### See Also

- [One-Click Checkout for Faster Transactions](https://help.salesforce.com/s/articleView?id=commerce.payments_oneclickcheckout_intro.htm&language=en_US)
- [_Knowledge Article_: System Verification Codes not received for Salesforce](https://help.salesforce.com/s/articleView?id=000383218&type=1&language=en_US)
- [Send a One-Time Password to Any Store on the Same Org](https://help.salesforce.com/s/articleView?id=commerce.payments_otp_multisite_login_workaround.htm&language=en_US)