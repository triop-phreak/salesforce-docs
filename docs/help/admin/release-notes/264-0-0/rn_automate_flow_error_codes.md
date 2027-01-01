---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c57c40878e95d7277791ed6e87c0713305bd1e5f3071156322184bfb248ac879
title: Flow Error Codes Were Changed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_error_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_error_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a2455165f494e2f86b0d2e571ea433b1f6f306e89dd97083493fd1875723ba6
description: Salesforce Flow reports two dedicated error codes, so you can identify these failures on their own. SELF_RESCHEDULING_ASYNC_PATH replaces MAX_DEPTH_IN_FLOW_EXECUTION in cases where an asynchronous path tries to reschedule itself. INVOCABLE_ACTION_EXCEPTION replaces UNKNOWN_EXCEPTION in cases where an invocable action fails.
products:
  - Cross Cloud
release: "264"
---
# Flow Error Codes Were Changed

Salesforce Flow reports two dedicated error codes, so you can identify these failures on their own. `SELF_RESCHEDULING_ASYNC_PATH` replaces `MAX_DEPTH_IN_FLOW_EXECUTION` in cases where an asynchronous path tries to reschedule itself. `INVOCABLE_ACTION_EXCEPTION` replaces `UNKNOWN_EXCEPTION` in cases where an invocable action fails.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Flow errors now include these error codes:

- `SELF_RESCHEDULING_ASYNC_PATH`: When an asynchronous path in a record-triggered flow saves records that run the same path again, Salesforce Flow blocks the save and the flow fails. The failure previously reported `MAX_DEPTH_IN_FLOW_EXECUTION`, which other flow errors also use. The error message text is unchanged: "An after-commit path can’t reschedule itself."
- `INVOCABLE_ACTION_EXCEPTION`: When an invocable action, such as an Apex or Connect API action, fails with an unexpected error, the flow reports this code. Previously, these failures reported `UNKNOWN_EXCEPTION`, which other flow errors also use.

**How:** To see the error codes, from Setup, go to **Paused and Failed Flow Interviews**, and then open the **All Failed Flow Interviews** list. If you filter, report on, or alert on `MAX_DEPTH_IN_FLOW_EXECUTION` or `UNKNOWN_EXCEPTION` to catch these failures, update your settings to use `SELF_RESCHEDULING_ASYNC_PATH` or `INVOCABLE_ACTION_EXCEPTION`.