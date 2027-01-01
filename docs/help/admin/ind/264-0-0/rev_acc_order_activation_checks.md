---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60a13807a15e2f8f9938d296a20b060fef2a4974b2e6e14b03d5dcaf102c325f
title: Order Activation Gate Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_order_activation_checks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_order_activation_checks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8dee3802e39b40a42774663ecd9b1092f98d798acd9dbd1154586635b198d6e
description: Keep orders from activating until they pass enabled checks, with one error listing all failed checks.
products:
  - Revenue Cloud
release: "264"
---
# Order Activation Gate Checks

Keep orders from activating until they pass enabled checks, with one error listing all failed checks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Order Activation Gate Checks is an optional bundle in the Quote to Order Conversion accelerator. The bundle installs a record-triggered flow that runs when an order is created as Activated or its status changes to Activated. The flow blocks activation and shows one error that lists every failed check.

All four checks are off when the bundle installs them. Turn on the checks that match your order process, and then activate the flow. Installation alone doesn't block activation. You can also customize the installed flow to add more checks.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the bundle in a sandbox. Turn on only the checks that you need, and then activate the flow before your sales reps activate orders.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example An order is missing a postal code and has no bill to contact. With those two checks turned on, activation fails and the error lists both issues. The sales rep completes the billing address, adds a bill to contact with an email address, and activates the order.

- **[Order Activation Gate Check Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_activation_check_components.htm&release=264.0.0&type=5)**  
    Review the flow, enable formulas, and error messages installed with the Order Activation Gate Checks bundle.
- **[Customize the Validate Order Before Activation Flow](https://help.salesforce.com/s/articleView?id=ind.rev_acc_turn_on_activation_checks.htm&release=264.0.0&type=5)**  
    Turn on the activation checks that you need by customizing and activating the Validate Order Before Activation flow.