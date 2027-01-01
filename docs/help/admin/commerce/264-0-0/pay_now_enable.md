---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e938d5df1b1b1ba4cdadaec6f32ef7064593423486e4df5492917a568d7b5ce2
title: Check the Pay Now URL in the Payment Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf3f01fd66cabc101d5c89cf65284020d3115b7f7debe3dbca1797bd1b5bcc79
description: The Pay Now store's URL is one of the Payments settings. After you set up Pay Now, this URL is linked to the active store. If you have trouble generating payment links, verify that the correct URL is specified in the settings.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Check the Pay Now URL in the Payment Settings

The Pay Now store's URL is one of the Payments settings. After you set up Pay Now, this URL is linked to the active store. If you have trouble generating payment links, verify that the correct URL is specified in the settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_important.png)

Important If you have more than one Pay Now store, the Pay Now Site URL on the Payments page must be for the store in use. Otherwise, you can't generate payment links.

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/comm_setup_icon_no_border.png) and select **Setup**.
2. In the Quick Find box, search and select Payments.
3. In the Pay Now section, make sure that the Pay Now site URL is for the active store. If you are unsure, check the site settings.
    
    1. From Setup, in the Quick Find box, enter and select Digital Experience.
    2. Select **All Sites**, and copy the URL for the active Pay Now site.
    3. If you change the domain of the Pay Now site, update the URL.
    
    ![Pay Now URL on Payments Settings page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/pay_now_troubleshoot_url.png)
4. Click **Save**.
5. Return to the Quick Find box and enter `Trusted URLs`.
6. Verify that `https://js.stripe.com` is in the Trusted URL list. If it’s not in the list, add it using Stripe as the API name.
7. Under CSP Directives, select **frame-src (iframe content)**.
    
    ![Trusted URL settings for Pay Now](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/payments/images/pay_now_trusted_url.png)

#### See Also

- [Set Up Pay Now as a Standalone Feature](https://help.salesforce.com/s/articleView?id=commerce.pay_now_easy_setup.htm&language=en_US)
- [Set Up Pay Now with B2B and D2C Commerce](https://help.salesforce.com/s/articleView?id=commerce.pay_now_easy_setup_comm_plus_sfp.htm&language=en_US)
- [Upgrade Pay Now](https://help.salesforce.com/s/articleView?id=commerce.pay_now_upgrade_payment_pages.htm&language=en_US)
- [Add a Payment Link to a Salesforce Record](https://help.salesforce.com/s/articleView?id=commerce.pay_now_app_integration.htm&language=en_US)