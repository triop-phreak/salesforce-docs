---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27794e482847a1adf448144ce3ae76307f5bd156f714c5820f17dac1ff5ef8c1
title: Process BORIS Returns with BORIS SPI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_process_boris_spi.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_spi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1eec4e70d9e4526031fb12fc8f52ceba022cfb02acd30b832fae95ae6bdf98e
description: For merchants using the BORIS SPI where the order master is managed by Point of Sale for in-store transactions but remains external for BORIS returns, we offer three methods for processing BORIS returns. Configuring returns with an external system via OMS isn’t supported.
products:
  - Commerce
release: "264"
---
# Process BORIS Returns with BORIS SPI

For merchants using the BORIS SPI where the order master is managed by Point of Sale for in-store transactions but remains external for BORIS returns, we offer three methods for processing BORIS returns. Configuring returns with an external system via OMS isn’t supported.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important

When integrating the order SPI, the OrderSource/Channel field is mandatory for order imports. Merchants send this field to Point of Sale with the value WEB for online orders, which will be processed as 'BORIS Refunds' in [GMV reports](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_sales_hourly_reports.htm&release=264.0.0&type=5 "Configure and access total and hourly sales reports in the Point of Sale (POS) app."). For in-store orders, the field should be set to 3IN\_STORE.

## Configure BORIS Refunds for Point of Sale Referenced Refunds

Merchants can process refunds through Point of Sale if a token is provided.

1. Integrate [BORIS\_GET\_ORDER\_DETAIL SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_config_boris_order_controller.htm&language=en_US).
2. Turn on Use new order search service (useOrderSearchV2) via Store Management in CMS.
3. Configure [Returns Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies.").
4. Configure [Payment Gateway](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_config.htm&release=264.0.0&type=5 "Configure payment gateways in Point of Sale CMS to securely process customer payments. By connecting preferred payment providers, you streamline transactions and enhance the customer checkout experience. Accept a variety of payment methods, reduce friction, and improve overall sales efficiency.") including General Settings, Connectivity/Authentication, and Terminal Configuration.

## Configure BORIS Refunds for Point of Sale Unreferenced Refunds

Merchants can process an unreferenced refund directly at the terminal.

1. Integrate [BORIS\_GET\_ORDER\_DETAIL SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_config_boris_order_controller.htm&language=en_US).
2. Turn on Use new order search service (useOrderSearchV2) via Store Management in CMS.
3. Configure [Returns Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies.") including Unreferenced Refunds.
4. Configure [Payment Gateway](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_config.htm&release=264.0.0&type=5 "Configure payment gateways in Point of Sale CMS to securely process customer payments. By connecting preferred payment providers, you streamline transactions and enhance the customer checkout experience. Accept a variety of payment methods, reduce friction, and improve overall sales efficiency.") including General Settings, Connectivity/Authentication, and Terminal Configuration.

## Configure BORIS Refunds for Point of Sale via Tender Mapping

Merchants can remap the tender and issue the refund as a gift card, for example.

1. Integrate [BORIS\_GET\_ORDER\_DETAIL SPI](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_config_boris_order_controller.htm&language=en_US).
2. Turn on Use new order search service (useOrderSearchV2) via Store Management in CMS.
3. Configure [Returns Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies.") including Return Tender Mapping.