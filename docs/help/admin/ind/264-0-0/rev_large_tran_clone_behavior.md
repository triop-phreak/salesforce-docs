---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 221bc1d4a316d79f3c51ff64f3c41b0f891b2d10e6a2ec8ba9afc0668871de1a
title: Clone Behavior for Large Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_clone_behavior.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_clone_behavior.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cd60fad9dab2c17442134ef6872d1158742ed7cda906cff3328a4dea293a8a3
description: When you clone a large quote or order, a context-based cloning process is used. Keep these limits and behaviors in mind when you work with cloning large quotes or orders.
products:
  - Revenue Cloud
release: "264"
---
# Clone Behavior for Large Transactions

When you clone a large quote or order, a context-based cloning process is used. Keep these limits and behaviors in mind when you work with cloning large quotes or orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

- Cloning a large quote or order runs asynchronously, returning a request ID and a sales transaction ID for tracking progress. Reps can see real-time status via a progress indicator and a completion alert when done.
- Quotes and orders with ramped line items, ramp groups, or an amend, renew, cancel, or transfer action can't be cloned.
- A cloned quote or order doesn't automatically reprice or reconfigure its products.