---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 482c352c6c5f6b369386e280ffe9a0b339864475063833005129b41ec0521f7d
title: Prevent Unnecessary Action Status Updates During MACD Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cpq_prevent_unnecessary_action_status_updates_during_move_add_change_delete_macd.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_prevent_unnecessary_action_status_updates_during_move_add_change_delete_macd.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e8bfc60b9a852cf55d2e39bf1d2157cbcaec6565791ceb56417601145b7087e
description: Preserve the Existing status on asset line items when Move, Add, Change, Delete (MACD) rules update attribute properties without altering the actual values. Industries CPQ compares original and current values to ensure only actual data modifications trigger a Change status. This logic prevents unnecessary processing errors in downstream Order Management systems.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prevent Unnecessary Action Status Updates During MACD Operations

Preserve the Existing status on asset line items when Move, Add, Change, Delete (MACD) rules update attribute properties without altering the actual values. Industries CPQ compares original and current values to ensure only actual data modifications trigger a Change status. This logic prevents unnecessary processing errors in downstream Order Management systems.

**Where:** This change applies to Classic and Lightning Experience in all editions with Communications, Media, Energy & Utilities managed package.

**Who:** This feature is available to users with the Industries CPQ license and the necessary permissions to configure and use Standard Cart APIs.

**Why:** Previously, both value modifications and metadata changes triggered a status update to Change. Distinguishing modification types ensures that the Line Item Action Status remains Existing for behavior changes, offering a clearer view of actual asset modifications.

**How:** From the CPQ Configuration Setup, enable the **MACDLineItemActionStatus** setting.