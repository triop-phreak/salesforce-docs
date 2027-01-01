---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a49318c3a64e5261787fd08d52a3d1583dfb169005c451e88444d9ec5eaceeb
title: Guest Basket Lifetime Limit Is Increased
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_guest_basket_lifetime.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_guest_basket_lifetime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 234e62c7ed51ff700c62b1be630f67e2c002d4a2dc4c31d1c5d23e22d064583f
description: The lifetime limit for a guest customer basket is now the lesser of 30 days and the registered customer basket lifetime. Previously, it was the lesser of 7 days and the registered customer basket lifetime. This limit applies to input validation in the BM Basket Preferences UI and Basket Preferences Import. It also affects resolving the guest basket lifetime if it isn’t set, for example, for the basket cleanup job.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Guest Basket Lifetime Limit Is Increased

The lifetime limit for a guest customer basket is now the lesser of 30 days and the registered customer basket lifetime. Previously, it was the lesser of 7 days and the registered customer basket lifetime. This limit applies to input validation in the BM Basket Preferences UI and Basket Preferences Import. It also affects resolving the guest basket lifetime if it isn’t set, for example, for the basket cleanup job.