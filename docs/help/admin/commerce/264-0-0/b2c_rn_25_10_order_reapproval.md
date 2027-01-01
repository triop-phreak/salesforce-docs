---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9e7d24f063f060ddab763bfb6396b8724efdf70906f316728d217630a78e591
title: Notify Shoppers When a PayPal Order Needs Reapproval
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_10_order_reapproval.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_10_order_reapproval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bb915d628a92f52132723ce8e310842f7ce84dd3d6acbaa6b04807e46ef3caa
description: Create a localized, personalized message to inform shoppers when an approved PayPal order amount increases and requires reapproval. Previously, a default message appeared if a payment amount needed reapproval.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Notify Shoppers When a PayPal Order Needs Reapproval

Create a localized, personalized message to inform shoppers when an approved PayPal order amount increases and requires reapproval. Previously, a default message appeared if a payment amount needed reapproval.

**Where:** This change applies to Salesforce Payments for B2C Commerce.

**How:** In the `salesforcepayments.properties` property file in any cartridge, add `paypal.error.PAYER_ACTION_REQUIRED` with your custom message. For example, `paypal.error.PAYER_ACTION_REQUIRED=We’re sorry to inform you that the payment amount has increased. Please return to PayPal if you would like to reapprove the order.`

#### See Also

- [Class Resource](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/index.html?target=class_dw_web_Resource.html)