---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eabc2844b1ff6fd2cb75e161f4f8eb8ddaea2a9bbd314ef229a73606ee16956
title: Control the Order of Payment Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_om_payment_sequence.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_om_payment_sequence.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 555432b7c8413048503dea5a8918bf7d077c91da0ddce029c76a168dda2e2a4b
description: Define a sequence when capturing funds from multiple payment methods. Previously, default logic determined how to apply funds to an invoice, which limited control over split fulfillments or specific payment types. You can now add an action element to the Ensure Funds Async flow or implement your own default payment sequence using Apex to rank payment summaries and specify capture amounts.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Control the Order of Payment Capture

Define a sequence when capturing funds from multiple payment methods. Previously, default logic determined how to apply funds to an invoice, which limited control over split fulfillments or specific payment types. You can now add an action element to the Ensure Funds Async flow or implement your own default payment sequence using Apex to rank payment summaries and specify capture amounts.

**Where:** This change applies to Order Management in Enterprise, Unlimited, and Developer editions.

**When:** This feature is available in sandbox orgs. It’s available in production on a rolling basis in Spring ’26. Contact Salesforce Customer Support for more information.

#### See Also

- [_Salesforce Help:_ Payment Sequencing (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=commerce.om_impl_payment_sequencing.htm&language=en_US)
- [_Salesforce Help:_ Flow Core Action for Order Management: Ensure Funds Async (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_om_actions_ensure_funds_async.htm&language=en_US)
- [_Salesforce Developer:_ Payment Sequencing (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/atlas.en-us.order_management_developer_guide_html.meta/order_management_developer_guide_html/order_management_payment_sequencing.htm)