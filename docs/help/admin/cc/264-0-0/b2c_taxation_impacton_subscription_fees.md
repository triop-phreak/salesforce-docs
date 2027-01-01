---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1756d57e1930be2da89c52d1714317a2725ee82603f13058acd3af626448ec12
title: Taxation (Net and Gross) Impact on Subscription Fees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_taxation_impacton_subscription_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_taxation_impacton_subscription_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499079d3f3f6c8d9751fc40531e4cf2357bd805ab3dd440da8c170c08f803567
description: For proper calculation of GMV and resulting B2C Commerce subscription fees, it's critical that all orders have proper tax handling.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Taxation (Net and Gross) Impact on Subscription Fees

For proper calculation of GMV and resulting B2C Commerce subscription fees, it's critical that all orders have proper tax handling.

This is done via standard Salesforce B2C Commerce tax tables or third-party integration to services such as Avalara and SpeedTax (both members of our LINK program).

If a B2C Commerce customer or reseller chooses to implement B2C Commerce in such a way as to not calculate and account for taxation at the time of order creation, such tax is included in the GMV calculation and in calculating the subscription fees due and payable from such customer/reseller. By not calculating and excluding taxes, the customer and reseller acknowledges that the definition of GMV included in the customer/reseller’s contract with Salesforce will effectively be modified to include all such taxes and the subscription fees increased accordingly. To avoid this increase in subscription fees, it's therefore a best practice to make sure that all B2C Commerce instances be configured to properly account for taxation, regardless of the use of this calculation downstream from B2C Commerce or within a web-store, mobile-store or call-center application.