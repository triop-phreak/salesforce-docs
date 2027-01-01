---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 755da0db1dc5bb263649cc19a76984caa70db51845041e07e19add18f459deaf
title: Update Existing Flow Approval Processes to Run Background Steps Synchronously When Actions Support It
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_automated_approvals_synchronous_background_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_synchronous_background_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06f6777b4961c3f1bbf9fa69d4130e7567e381fa94e90b7a6b14a2bb06076691
description: Background steps that call synchronous actions now run synchronously, reducing end-to-end latency for your running flow approval processes. Previously, any background step containing an Action element ran asynchronously, regardless of whether the action itself was synchronous. To take advantage of this change in existing flow approval processes, update the flow approval process’s API version to 68.0 or later.
products:
  - Cross Cloud
release: "264"
---
# Update Existing Flow Approval Processes to Run Background Steps Synchronously When Actions Support It

Background steps that call synchronous actions now run synchronously, reducing end-to-end latency for your running flow approval processes. Previously, any background step containing an Action element ran asynchronously, regardless of whether the action itself was synchronous. To take advantage of this change in existing flow approval processes, update the flow approval process’s API version to 68.0 or later.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.

**How:** To opt in, open the flow approval process’s version properties in Flow Builder and set API Version for Running the Flow Approval Process to 68.0 or later. Flow approval processes running an earlier API version keep the previous asynchronous behavior.

#### See Also

- [_Salesforce Help_: Background Steps](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_concepts_background_step.htm&type=5&language=en_US)