---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e27d432e6cd709025b3fac45da9d2579dd7c7991040514868f3ee12948687776
title: Adyen Payment Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_adyen_payment_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_adyen_payment_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b09546baf33db2c2e732cbd6de7668519d7cba33f0392f3baaf635cd4b56fd
description: Integrate supported Adyen payment methods integrate with Point of Sale (POS), allowing your customers to use a variety of payment options.
products:
  - Commerce
release: "264"
---
# Adyen Payment Methods

Integrate supported Adyen payment methods integrate with Point of Sale (POS), allowing your customers to use a variety of payment options.

Currently only US-available payment methods have been listed here as the Salesforce Adyen test account is US-based.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Some payment methods require further certification by Salesforce for these reasons:

- Requires test account to certify: Certification for these methods will require a test account to complete the certification process. This is unique to gift card payment methods. This test account is required to link the Adyen payment method to the gift card provider's account.
- Requires additional testing to certify: Certification for these methods will require additional testing from Salesforce engineering. This applies to some digital wallet or 'buy not pay later' services as sandbox test accounts will have to be created to test. If these methods are required, reach out to your Salesforce representative.
- Requires SDK integration. Supporting this payment method requires additional work from PS engineering. If these methods are required, reach out to your Salesforce representative.
- Ecommerce-specific payment method. This payment method is only supported for ecommerce platforms and doesn't have support for in store payments via the terminal.

## Credit and Debit Cards

 
| Payment Method | Is supported? |
| --- | --- |
| American Express | Yes |
| Accel | Yes |
| Bancontact (BCMC) | Yes |
| Cartes Bancaires | Yes |
| China UnionPay | Yes |
| Dankort | Yes |
| Diners | Yes |
| Discover | Yes |
| Elo | Yes |
| Hipercard | Yes |
| JCB | Yes |
| Maestro | Yes |
| Mastercard | Yes |
| Nyce | Yes |
| Pulse | Yes |
| Star | Yes |
| UATP | Yes |
| Visa | Yes |
| Visa Electron | Yes |
| V-Pay | Yes |

To test contactless payments, use a card version of 2.4 or newer.

## Gift Cards

 
| Payment Method | Is supported? |
| --- | --- |
| GiveX | Yes |
| Stored Value Solutions (SVS) | Yes |
| Fiserv (formerly ValueLink) | Yes |

## Digital Wallets

 
| Payment Method | Is supported? |
| --- | --- |
| Apple Pay | Yes |
| PayPal | Requires additional testing to certify. |
| Google Pay | Yes |
| Union Pay | Requires additional testing to certify. |
| Samsung Pay | Requires SDK integration. |
| Amazon Pay | Ecommerce-specific payment method. |
| TWINT\* | Yes - Verified by a merchant in the EU region. |

To test contactless payments, use a card version of 2.4 or newer.

## Buy Now, Pay Later Services

 
| Payment Method | Is supported? |
| --- | --- |
| Affirm | Yes [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_adyen_buy_now_pay_later.htm&release=264.0.0&type=5 "Use Point of Sale (POS) app and Adyen terminals to accept Affirm payments, offering customers a Buy Now, Pay Later option.") |
| Afterpay | Yes, requires setup from Adyen and additional testing to certify |
| Klarna | Currently not supported, this requires additional testing to certify |