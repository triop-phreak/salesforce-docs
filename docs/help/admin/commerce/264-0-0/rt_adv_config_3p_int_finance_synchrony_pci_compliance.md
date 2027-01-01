---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d505da827c5ee3ca7920557c891f80e4cd0f7e4fc336a45e09ff38062c8a324
title: Maintain PCI Compliance with Synchrony
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_finance_synchrony_pci_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_pci_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7383320433acaed9e7862e937d01ba055823c351db079f4265ba8c7666fcc94f
description: Add a form to your Point of Sale app for customers that opt to use Synchrony as a payment method. After a store associate submits the form, the app retrieves a secure, PCI-compliant token that substitutes for a credit card number. The token enables the checkout to remain compliant without collecting the customer's full card information.
products:
  - Commerce
release: "264"
---
# Maintain PCI Compliance with Synchrony

Add a form to your Point of Sale app for customers that opt to use Synchrony as a payment method. After a store associate submits the form, the app retrieves a secure, PCI-compliant token that substitutes for a credit card number. The token enables the checkout to remain compliant without collecting the customer's full card information.

- **Remaining Balance** –This read-only field displays the remaining balance of the customer’s order.
- **Amount** – The amount that the customer finances and applies to the order balance.
- **Payment Type Code** – A code that represents the financing option the customer chooses, such as 112 for a 6-month interest-deferred plan.
- **First Name** – Customer’s first name.
- **Last Name** – Customer’s last name.
- **Postal ZIP Code** – Customer’s postal ZIP code.
- **Social Security Number (SSN)** – The last four digits of the customer’s SSN.
- **ID Validation Checkbox** – To confirm that a store associate has checked the customer’s identity by looking at a government-issued ID.

The form must include these fields for financing details, customer information, and customer identity verification.

This feature works only on an iPhone or iPad and requires:

- **Modern POS App Build** 10.10.1 or later

You can’t use the finance tender form offline.

#### See Also

- [_Salesforce Help:_ Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS.")
- [_Salesforce Help:_ Create a Finance Form Layout for Synchrony](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_finance_form.htm&release=264.0.0&type=5 "To maintain Payment Card Industry (PCI) compliance with Synchrony, add a finance tender form to your Point of Sale CMS.")
- [_Salesforce Help:_ Add a Finance Tender Layout to a Point of Sale App](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_tender_layout.htm&release=264.0.0&type=5 "Assign a finance tender layout to an app configuration in Point of Sale CMS.")