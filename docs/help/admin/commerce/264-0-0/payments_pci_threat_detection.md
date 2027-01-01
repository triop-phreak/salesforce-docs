---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 221378a3dccce0f07b0c3dccdd1b691e60d361c9a8d51ce62970c6e5a52fce6f
title: Payment Page Tamper Detection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/payments_pci_threat_detection.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.payments_pci_threat_detection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fa6a5fe0059f82e417be75ce5002b5679bd84b36c2bb416ddf514482b546f8d
description: To make sure customer payment data is secure, Salesforce Payments complies with the latest PCI standard for detecting changes to Content Security Policy (CSP) headers and scripts. The PCI standard applies to any payment form where customers enter their information, including the checkout page, Pay Now payment pages, and mini carts that include express checkout.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Payment Page Tamper Detection

To make sure customer payment data is secure, Salesforce Payments complies with the latest PCI standard for detecting changes to Content Security Policy (CSP) headers and scripts. The PCI standard applies to any payment form where customers enter their information, including the checkout page, Pay Now payment pages, and mini carts that include express checkout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If Salesforce Payments detects changes to a payment web page header or the insertion of javascript, it triggers a Content Security Policy (CSP) platform event with these fields:

- Context––URL of the payment page where the change occurred.
- Notification Type–Header or script change.
- Notification Message–Tells the admin what change was detected.

To secure customer payment information, subscribe to these events, and, if necessary, take corrective action. To receive these events, create an Apex trigger or a platform event-triggered flow. For more information, see [Subscribing to Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_subscribe.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-payments-264-0-0-production-enus/11db33f9-98be-47cb-bbd9-0abfa64688df/images/icon_note.png)

Note Payment pages that use the Salesforce Payments, Payment, or Dual Payment Experience Builder components are compliant by default. If you use a third-party payment provider with a custom payment component, verify whether change detection is implemented.