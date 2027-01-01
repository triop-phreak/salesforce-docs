---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37bac1051a69127fcbab63f1ebcc4a0aedacb5018409450dbfe5a4e5e9c31bf5
title: Process BORIS Returns with Salesforce Order Management (SFOM) Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_returns_process_boris_sfom.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_returns_process_boris_sfom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 786a6cdaec12367534817c0e9868caef71cb294445426e7c41bd1db6ea8e0fe4
description: For merchants using an SFOM connector, BORIS returns can either be processed externally or through an unreferenced refund for No Receipt Returns (NRR). Returns via referenced funds and tender mapping aren’t supported.
products:
  - Commerce
release: "264"
---
# Process BORIS Returns with Salesforce Order Management (SFOM) Connector

For merchants using an SFOM connector, BORIS returns can either be processed externally or through an unreferenced refund for No Receipt Returns (NRR). Returns via referenced funds and tender mapping aren’t supported.

## Configure Refunds with an External System via OMS

Merchants can process refunds through their SFOM system by returning funds to the original payment method.

Configured [Salesforce OMS integration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms.htm&release=264.0.0&type=5 "Integrate the Salesforce Order Management System (OMS) connector with the Point of Sale platform.") with the below flags toggled on:

- Enable Returns
- Master of Record for Web Orders

## Configure Refunds for Point of Sale Unreferenced Refunds

Not currently supported, however, if merchants allow No Receipt Returns (NRR) then these configurations are needed in CMS.

1. Configure [Salesforce OMS integration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_sf_int_oms.htm&release=264.0.0&type=5 "Integrate the Salesforce Order Management System (OMS) connector with the Point of Sale platform.") with **Enable Returns** turned on.
2. Configure [Returns Policy Configuration](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_returns_policy_configuration.htm&release=264.0.0&type=5 "The Point of Sale (POS) app lets store associates perform returns on purchased items based on configured policies.") including Unreferenced Refunds and NRR.
3. Configure [Payment Gateway](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_config.htm&release=264.0.0&type=5 "Configure payment gateways in Point of Sale CMS to securely process customer payments. By connecting preferred payment providers, you streamline transactions and enhance the customer checkout experience. Accept a variety of payment methods, reduce friction, and improve overall sales efficiency.") including General Settings, Connectivity/Authentication, and Terminal Configuration.