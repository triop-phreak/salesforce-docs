---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e1e17dd131a5796a8c94063594851ba4597af88d7005dfdd3fe733c0735e168
title: Offline Payment Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_pos_offline_support_offline_payment_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_offline_support_offline_payment_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15b8c398507556c9e3a25d891299b4c0719fbdac0ff5b6bcfc9f35f713debe4f
description: Configure your POS to support offline transactions with Adyen terminals by specifying the types of offline transactions, card types, and transaction limits.
products:
  - Commerce
release: "264"
---
# Offline Payment Configurations

Configure your POS to support offline transactions with Adyen terminals by specifying the types of offline transactions, card types, and transaction limits.

## Prerequisites

- The POS is set up to interact with Adyen via Local Terminal API.
- The Adyen terminal and POS are on the same network. The local network is up even though the external carrier network is down.

## Configuration

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip These configurations can be set up by contacting Salesforce Customer Support.

- **Type of Offline Transactions:** Offline EMV or Store and Forward (SAF).
- **Card Types**: List of credit/debit cards that you have configured for your account. You can request to restrict some of these for offline transactions.
- **Transaction limit**: Max number of transactions you can perform on a terminal per offline session. It resets after the terminal is back online.
- **Offline swipe limit**: Max amount that can be charged on a card per swipe.
- **Floor limit**: Max value of an SAF transaction that can be approved while your integration is offline. Transactions more than this amount will be declined.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Turning on SAF comes with a risk of online payment failures after offline approvals. Carefully decide on the limits you want to comfortably set on SAF transactions. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_verifone_saf.htm&release=264.0.0&type=5 "Configure Verifone Store and Forward (SAF) so the Point of Sale (POS) app keeps processing credit card transactions if the network isn't working.")