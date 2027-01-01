---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aad62e5d2c31bfe1b0c7ca4f666761a30e4ac13e321992da1dd1b1b6fd944e16
title: Verify One-Click Checkout Settings for the Pay Now Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/pay_now_site_perms_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.pay_now_site_perms_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c37eeab4a6572be33caf93f09ea27459ddca6f06abeb58dd2550127b2b4bb8ac
description: The Commerce Setup Assistant automatically enables self-registration so customers can sign up for an account at your store, and use one-click checkout. If you are having any issues with one-click checkout, verify the passwordless login setting for the store.
products:
  - Salesforce Payments
  - Commerce
release: "264"
---
# Verify One-Click Checkout Settings for the Pay Now Store

The Commerce Setup Assistant automatically enables self-registration so customers can sign up for an account at your store, and use one-click checkout. If you are having any issues with one-click checkout, verify the passwordless login setting for the store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.payments_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. From the App Launcher, enter and select All Sites.
2. Click **Workspaces** next to the Pay Now store.
3. Select **Login & Registration**.
4. For **Universal Registration**, verify that the **Allow self-registration and passwordless login via the Universal Registration API** checkbox is selected.
5. Save your changes.
6. If you make any changes, republish publish the store.

#### See Also

- [One-Click Checkout for Faster Transactions](https://help.salesforce.com/s/articleView?id=commerce.payments_oneclickcheckout_intro.htm&language=en_US)
- [Publish Your Store](https://help.salesforce.com/s/articleView?id=commerce.comm_publish_store.htm&type=5&language=en_US)