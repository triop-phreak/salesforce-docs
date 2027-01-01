---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe9dcab2bbf087fce908e58d65758544e4aa492ab4382a9743006ac46eda9f05
title: Add a Finance Tender Layout to a Point of Sale App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_3p_int_finance_tender_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_tender_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3d3ffe6dab151b0b85e33894e0d8db444df944016f0546ae9fe24a82688aba
description: Assign a finance tender layout to an app configuration in Point of Sale CMS.
products:
  - Commerce
release: "264"
---
# Add a Finance Tender Layout to a Point of Sale App

Assign a finance tender layout to an app configuration in Point of Sale CMS.

1. In CMS, go to **Apps**.
2. Select the **app configuration** used in stores that support financing.
3. Select **Edit**.
4. Go to **Modules** | **Cart**.![A screenshot shows the options for setting up a tender layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_3p_int_finance_tender_layout.png)
5. Edit **Finance Tender Layout** and select a layout.
6. Save your changes.

#### See Also

- [_Salesforce Help:_ Set Up Processing of Synchrony Credit Card Purchases using Adyen](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony.htm&release=264.0.0&type=5 "The POS app, in combination with an Adyen terminal, supports the recognition of Synchrony cards and enables financing transactions. During checkout, when a customer chooses to pay with their Synchrony PLCC and the card is presented, the store associate can process the payment. If the order total meets a set threshold, the store associate can offer financing, which requires the customer to sign an electronic disclosure and financing contract. The threshold, electronic disclosure, and financing contract terms are customizable in the CMS.")
- [_Salesforce Help:_ Maintain PCI Compliance with Synchrony](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_pci_compliance.htm&release=264.0.0&type=5 "Add a form to your Point of Sale app for customers that opt to use Synchrony as a payment method. After a store associate submits the form, the app retrieves a secure, PCI-compliant token that substitutes for a credit card number. The token enables the checkout to remain compliant without collecting the customer's full card information.")
- [_Salesforce Help:_ Create a Finance Form Layout for Synchrony](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_finance_synchrony_finance_form.htm&release=264.0.0&type=5 "To maintain Payment Card Industry (PCI) compliance with Synchrony, add a finance tender form to your Point of Sale CMS.")