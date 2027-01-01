---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82c2128aceea62c08c4f0514e488123d17e59d39a7e97961b4aaa2b5b29b4012
title: Allow Payment Gateway and Gift Card Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_payment_gateway_card_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_payment_gateway_card_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1a4215ad01639c439454109fe0f2557c91f1681972511e66c4ea97ef0c1e10d
description: Integrate gift card providers with your payment gateways to turn on gift card functionality. The gift card provider supplies credentials that your gateway provider configures as a payment method.
products:
  - Commerce
release: "264"
---
# Allow Payment Gateway and Gift Card Providers

Integrate gift card providers with your payment gateways to turn on gift card functionality. The gift card provider supplies credentials that your gateway provider configures as a payment method.

The gift card provider supplies you with a set of credentials, which typically include an endpoint, username, and password. Share these credentials with your gateway provider, who then configures the gift card provider as a payment method within your account.

## Adyen Configuration

For setting up your Adyen terminal, configure the device.storedValueEnabledGiftcards setting. This will enable gift cards on the terminal. This can cause payment reporting errors on Adyen if not configured.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important It's important that all configurations are done correctly or unexpected errors can arise. Refer to the Troubleshooting section for debugging guides on known error codes.

## Verifone Configuration

We recommend merchants contact their Verifone support team to request disabling Store and Forward (SAF) on terminals. Otherwise, imbalances can occur during reconciliation with gift card transactions if eligible funds are less than the order total.

## Supported Operations Across Gift Card Providers

Not all POS-supported gift card operations are supported by the gift card provider. Refer to the table to note the parity of supported operations across providers.

    
| POS | GiveX via Verifone PSDK | GiveX via Adyen | SVS via Adyen | Fiserv (ValueLink) via Adyen |
| --- | --- | --- | --- | --- |
| Activate | Activation | Activation | Issue | Activation |
| Add Balance | Increment | Increment | Reload/Recharge | Add Balance |
| Payment | Redemption | Forced Redemption | Tender/Redeem | Payment |
| Cash Out | Redemption | Redemption | Cash Out | Cash Out |
| Refunds | Increment | Refund | Refund (only to "MR" card) | Refunds |
| Check Balance | Balance Query | Balance Query | Balance Inquiry | Check Balance |
| Deactivate (Not user-facing) | Redemption | Deactivate | Not Applicable | Not Applicable |
| Void (Not user-facing) | Void | Cancel | Cancel | Not Applicable |
| Undo Load (Not user-facing) | Redemption | Undo Load | Cancel | Not Applicable |