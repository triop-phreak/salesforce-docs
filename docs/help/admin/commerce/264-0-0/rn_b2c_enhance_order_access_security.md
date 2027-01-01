---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1345e097886f78f209be19bfd9a4dd55c594ad946ce28979ce39adcde8f6f349
title: Enhance Order Access Security with the Allow List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_enhance_order_access_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_enhance_order_access_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cfff5537fc4af5d3074df4139130a2103514c8b0bb2c0795b620c4295b81f99
description: Enable the Allowlist feature on the Limit Storefront Order Access setting if you aren’t yet limiting Storefront Order Access at all. This feature enhances security, ensuring that the customer ID of the current session is identical with the customer ID used for the creation of the order being accessed.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enhance Order Access Security with the Allow List

Enable the Allowlist feature on the Limit Storefront Order Access setting if you aren’t yet limiting Storefront Order Access at all. This feature enhances security, ensuring that the customer ID of the current session is identical with the customer ID used for the creation of the order being accessed.

**When:** Starting with the B2C Commerce 24.5 release, the allowlist is available to test your storefront order access settings in Production. During this phase, storefront order access by controllers or hooks that aren’t on the allowlist isn't blocked. Controllers and hooks that access orders but aren’t included on the allowlist are posted in the alert section of the Business Manager.

**How:** In **Business Manager** | **Orders** | **Order Preferences**. Set the Limit Storefront Order Access dropdown to **Allowlist**. Enter the allowed storefront controllers as a comma-separated list. You can copy and paste them directly from the Business Manager alert. The alert highlights storefront order access after the feature is enabled.

Beginning with the B2C Commerce 24.8 release, the allowlist is functional. Attempts to fetch order information are blocked from storefront access, if the customer ID of the current session isn’t identical to the customer ID used for the creation of the order. Controllers and hooks not listed on the allowlist are blocked from storefront order access. If you don't change the Limit Storefront Order Access setting to Allowlist, you won’t experience any change from this feature.

#### See Also

- [Limit Storefront Order Access](https://help.salesforce.com/s/articleView?id=cc.b2c_limit_storefront_order_access_settings.htm&language=en_US)