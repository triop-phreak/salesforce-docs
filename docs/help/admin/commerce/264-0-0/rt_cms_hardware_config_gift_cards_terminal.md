---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c29f86b6465ec86f7de64451e4b9d2591e4206698aafd6f40e988e5a0b24bab
title: Configure Gift Card Payments in Payment Terminal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_config_gift_cards_terminal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_gift_cards_terminal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 388747280eb6c05f7176cbc44f6fdd8c77d67e1a0262db1658a6438d176ecf60
description: Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting.
products:
  - Commerce
release: "264"
---
# Configure Gift Card Payments in Payment Terminal

Configure Point of Sale's Point of Sale (POS) to accept gift card payments, add value, cash out, and check balances, using a payment terminal. Merchants can select the integration approach that suits their needs, verifying all transactions are available through gateway reporting.

Point of Sale supports both direct integrations and integrations via payment gateways.

- For direct integrations, we offer out-of-the-box support for Givex, Clutch, and NetSuite
- Via Adyen, we support Givex, SVS, and Fiserv (formerly Valuelink)
- Via Verifone Flex, we support Givex and SVS

For gift card platforms that overlap between direct and gateway integrations, you can select the approach that best suits your needs. Opting for the gateway approach makes sure that all transactions are available through the gateway reporting.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Merchants are responsible for directly contracting with their chosen gift card vendor. Point of Sale doesn't manage vendor contracts for merchants.

## Prerequisites

- Modern POS App Build:
    - Adyen: 8.7.1 or greater
    - Verifone: 9.5.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: no
- Supported Payment Gateway(s): Adyen & Verifone. Merchants shall work with their payment gateway providers to link gift card provider accounts
- Certified Gift Card Provider: Adyen (GiveX, SVS, ValueLink), Verifone (GiveX)

- **[Allow Payment Gateway and Gift Card Providers](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_payment_gateway_card_providers.htm&release=264.0.0&type=5)**  
    Integrate gift card providers with your payment gateways to turn on gift card functionality. The gift card provider supplies credentials that your gateway provider configures as a payment method.
- **[Set up Payment Gateway Settings in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_config_card_payment_settings_rt.htm&release=264.0.0&type=5)**  
    Configure gift card settings for Adyen and Verifone payment gateways so customers can use gift cards at your store. Enable gift cards, select a provider and SKU, and enter a cash-out configuration within Point of Sale CMS.
- **[View Gift Card Payments in the POS App](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_gift_card_end_user_docs.htm&release=264.0.0&type=5)**  
    Accept gift cards as payment by swiping at the terminal, manual entry, or scanning. Manage insufficient balances by applying partial payments, and use gift cards in multitender payment flows.
- **[Understand Gift Card Error Handling](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_gift_card_error_handling.htm&release=264.0.0&type=5)**  
    The Point of Sale (POS) app provides error handling for failed gift card transactions, so store associates know what actions to take.
- **[Troubleshoot Payment Terminal Issues](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_troubleshoot_payment_terminal_issues.htm&release=264.0.0&type=5)**  
    Troubleshoot common misconfiguration errors to verify smooth gift card functionality. Correctly configure settings on Point of Sale CMS, Adyen terminal settings/payment methods, and gift card provider settings.
- **[View Known Issues and Frequently Asked Questions (FAQs)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_payment_issues_faqs.htm&release=264.0.0&type=5)**  
    Process gift cards with ease in Point of Sale by understanding the limitations and frequently asked questions.