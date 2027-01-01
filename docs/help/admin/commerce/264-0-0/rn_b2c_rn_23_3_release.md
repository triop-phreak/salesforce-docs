---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b4781717a072857c222a6c6e6ab6bd288605149e8adafef3cb8819cfe8e3b99
title: 23.3 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_3_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_3_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735cb73cd57128665d17772905fbdfa471744f941e7a40fc4094baf3c0b4dd04
description: The B2C Commerce 23.3 release occurs Feb 9, 2023 through March 7, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.3 Release

The B2C Commerce 23.3 release occurs Feb 9, 2023 through March 7, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Successful Jobs Are No Longer Logged](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_more_efficient_logs.htm&release=264.0.0&type=5)**  
    To increase the efficiency of log volume, successful job steps for custom and global jobs with dedicated log files are no longer logged in the global job log file, or Log Center. You can still review successful job steps in the dedicated log file.
- **[ISV Partners Can Get a Trial Sandbox Automatically When Registering](https://help.salesforce.com/s/articleView?id=commerce.rn_automated_trial_sandbox.htm&release=264.0.0&type=5)**  
    B2C Commerce independent software vendor (ISV) partners can now get a trial sandbox environment within minutes of joining the AppExchange Partner program. ISV partner prospects can opt in for a 90-day trial sandbox when they register on the Partner Recruitment page. After their information is submitted, a trial sandbox is automatically provisioned, and the ISV partner receives an email with their sandbox credentials.
- **[Buy Now Items Get Their Own Cart](https://help.salesforce.com/s/articleView?id=commerce.rn_buy_now_items_get_cart.htm&release=264.0.0&type=5)**  
    Shoppers can now use Buy Now express checkout without losing the contents of an existing shopping cart. Buy Now express checkout puts items for purchase in a separate cart. To use this feature, upgrade the Payments plug-in (plugin\_commercepayments) to the latest version.
- **[Guest Basket Lifetime Limit Is Increased](https://help.salesforce.com/s/articleView?id=commerce.rn_guest_basket_lifetime.htm&release=264.0.0&type=5)**  
    The lifetime limit for a guest customer basket is now the lesser of 30 days and the registered customer basket lifetime. Previously, it was the lesser of 7 days and the registered customer basket lifetime. This limit applies to input validation in the BM Basket Preferences UI and Basket Preferences Import. It also affects resolving the guest basket lifetime if it isn’t set, for example, for the basket cleanup job.
- **[Enable the Shopper Context API in Business Manager](https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_enable_shopper_context.htm&release=264.0.0&type=5)**  
    The Shopper Context feature toggle is now exposed in Business Manager. Use the toggle for each B2C Commerce instance you want to use the API.
- **[Manage CDN Security and Certificate Configurations with CDN Zone APIs](https://help.salesforce.com/s/articleView?id=commerce.rn_manage_cdn_security_and_cert_zone_apis.htm&release=264.0.0&type=5)**  
    The CDN Zone APIs now support security and certificate configurations.
- **[New Promotion Limits](https://help.salesforce.com/s/articleView?id=commerce.rn_promo_tiers_limits.htm&release=264.0.0&type=5)**  
    To ensure that promotions are evaluated efficiently, limits for the number of promotion tiers, product options, categories, and other attributes are now enforced.