---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf7c937da22bd0377a5ab7eedaa948f55595baec6214a881b8e4b88e778073a
title: Streamline Mixed Cart Checkouts with Adyen Tokenization and Partial Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_adyen_tokenization.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_adyen_tokenization.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2be8b4506c7764a97682de9e097d8ceaebfdae8c27959d31368f9e607fcd8c89
description: Adyen payment gateways now secure card tokens during Endless Aisle and mixed cart transactions to effortlessly handle future reauthorizations. The gateway prompts customers for clear payment consent, immediately capturing the in-store total while authorizing the remaining balance. This enhancement works with card terminals and tap-to-pay payments. Previously, Endless Aisle order flows lacked card tokenization support.
products:
  - Cross Cloud
release: "262"
---
# Streamline Mixed Cart Checkouts with Adyen Tokenization and Partial Capture

Adyen payment gateways now secure card tokens during Endless Aisle and mixed cart transactions to effortlessly handle future reauthorizations. The gateway prompts customers for clear payment consent, immediately capturing the in-store total while authorizing the remaining balance. This enhancement works with card terminals and tap-to-pay payments. Previously, Endless Aisle order flows lacked card tokenization support.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Integrations | Payment Gateways** and edit an Adyen configuration. Select **Endless Aisline** under Payment Tokenization Events. Under Manual Payment Settings, turn on **Mixed Cart Payment: Partial capture**.

![Adyen payment gateway configuration in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.3_pos_adyentoken.png) ![Adyen payment gateway configuration in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.3_pos_adyentoggle.png)

#### See Also

- [_Salesforce Help:_ Adyen Payment Gateway Information (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_ayden_gateway_info.htm&language=en_US)