---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baf17adf62548cc1b73cc710fb4d71ed908bc2a1456863bf5b6f4317391a05eb
title: Configure Point of Sale Refund Processing Policies for Credit Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_configuring_refund_processing_policies_for_credit_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configuring_refund_processing_policies_for_credit_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f85c512ba6ceea7de6f27abcad33424d3f3428de09c6464e4245fefa5e6ae892
description: Configure your preferred refund processor for credit card orders by order type. You can also support unreferenced refunds in the POS app.
products:
  - Commerce
release: "264"
---
# Configure Point of Sale Refund Processing Policies for Credit Cards

Configure your preferred refund processor for credit card orders by order type. You can also support unreferenced refunds in the POS app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For credit card returns and refunds, the Refund Processing Policies for Credit Cards setting takes precedence over the [Return Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies.").

1. In CMS, go to **Store Management | Return Policy Configuration**.
2. Under Refund Processing Policies for Credit Cards, edit a policy for the order type. In-store order types can include endless aisle and mixed cart orders. Endless aisle orders are online orders placed in-store. Web Order refers to ecommerce orders placed outside Point of Sale.
3. On the next screen, select a processor under **Refund Processor**. For more information on available processor types, refer to Refund System Options.
4. Save your changes.

- **[Refund System Options](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_refund_system_options.htm&release=264.0.0&type=5)**  
    With Point of Sale, process credit card refunds using default, unreferenced, or external systems.