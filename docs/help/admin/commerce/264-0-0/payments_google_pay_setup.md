---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5189ce2474740987bcf2fd0a0523a51dca4c17019de7c2e998cbc2f521a5b6a7
title: Verify Google Pay Setup for Use with Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_google_pay_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_google_pay_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2352877b347e39bf72ad7cdebc5ad90ac6b8c1ce7f73772ac5b8c0c917ac4051
description: To make sure customers can select Google Pay at checkout, add it as a payment method when you set up a merchant account.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Verify Google Pay Setup for Use with Payments

To make sure customers can select Google Pay at checkout, add it as a payment method when you set up a merchant account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_note.png)

Note Google Pay is not available in all countries. For more information, see Stripe and Adyen documentation about Google Pay. Additionally, see [Countries or regions where you can use Google Pay](https://support.google.com/pay/answer/9023773#zippy=).

Confirm you added Google Pay by checking the merchant account’s payment method set. From the Payments app, choose **Settings** to view all merchant accounts. Open a merchant account record, and on the Related tab, view the sets in the Payment Method Sets section.

To test that Google Pay is rendering in a browser, make sure these Stripe-defined requirements are met.

- Use Google Chrome on a device that supports Google Pay.
- Save a card in your Google wallet.
- Use an HTTPS URL.
- Enable the Google Chrome setting Allow sites to check if you have payment methods saved.
- Don't use an incognito window.