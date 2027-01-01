---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57be1f789e8ce368c04f9b207294495e74347aa0ae47ed97f93fb46fa6d9f7dd
title: Prevent Unnecessary Action Status Updates During MACD Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comms_prevent_unnecessary_action_status_updates_during_macd_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_prevent_unnecessary_action_status_updates_during_macd_operations.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcf5278dfbfd4b853255bdae8720d90c5bbc165228e100681157b8a9415b68a4
description: Preserve the Existing status on asset line items when Move, Add, Change, Delete (MACD) rules update attribute properties without altering the actual values. Industries CPQ compares the original and current values so that only actual data modifications trigger a Change status. Previously, both value modifications and metadata changes triggered a status update to Change. This feature requires Standard Cart APIs to be enabled.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prevent Unnecessary Action Status Updates During MACD Operations

Preserve the Existing status on asset line items when Move, Add, Change, Delete (MACD) rules update attribute properties without altering the actual values. Industries CPQ compares the original and current values so that only actual data modifications trigger a Change status. Previously, both value modifications and metadata changes triggered a status update to Change. This feature requires Standard Cart APIs to be enabled.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management and Standard Cart APIs enabled.

**How:** Configure the MACDLineItemActionStatus setting in CPQ Configuration Setup.

#### See Also

- [Salesforce Help: _MACD Workflow Optimization_](https://help.salesforce.com/s/articleView?id=ind.comms_add_assets_to_quote.htm&language=en_US)