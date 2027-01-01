---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18c0b6ed23b07e2f8e84c2cf035bdc9bae619dfc628f222386afaaed0334b25d
title: Set Up OAuth Payment Token for PayPal Here Devices and Square
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_finance_paypal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_paypal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27bb84cc739b6fbeab152f3b640630150460355b82c5b2eaa9a825cce205b41f
description: Discover the process of setting up an OAuth token for a Paypal Here device and Square for use in Point of Sale. For these card readers to work, after merchants have provided initial keys, the user needs to login to CMS and invoke the Paypal and Square buttons to generate a secure token that will be used for checkout.
products:
  - Commerce
release: "264"
---
# Set Up OAuth Payment Token for PayPal Here Devices and Square

Discover the process of setting up an OAuth token for a Paypal Here device and Square for use in Point of Sale. For these card readers to work, after merchants have provided initial keys, the user needs to login to CMS and invoke the Paypal and Square buttons to generate a secure token that will be used for checkout.

- Paypal Here
- Technical Prerequisites
    - This feature does not require a 3rd party integration.
    - This feature does not require a new build
    - This feature does require a change in the CMS

1. In CMS, go to **Advanced** | **Payment Gateway** and create a payment gateway for Paypal Here.
    
    ![A form displays payment gateway settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_finance_paypal_settings.png)
    
    Fields marked in red are mandatory and can be retrieved from the Paypal Developer portal.
    
    Once this setup you see a new payment gateway setup.
    
    ![A form displays payment gateway configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_finance_paypal_setup.png)
2. Once Paypal has been setup, now navigate to **Advanced** | **Payment Authorization**. You will see PayPal enabled. Click on Authorize. This will open a new window where you will enter your paypal credentials to login and that will authorize Point of Sale to accept payment on Paypal Reader for the merchant.
    
    ![A payment authorization screen shows PayPal and Square options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_finance_paypal_authorize.png)