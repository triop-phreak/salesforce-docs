---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd1cc1e59e10f24b4232f57988157cf817d223b300ef10931c81026c462b0663
title: Automatically Deactivated Automations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_automatically_paused_or_deactivated_automations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_automatically_paused_or_deactivated_automations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3af8c28d20fd4538ab8c99b90c51e553b7c4af321071db53fae27e713c01666b
description: When an automation fails repeatedly over an extended time period, the automation is deactivated to improve system stability and performance. When an automation is deactivated, you receive an email notification to the email address entered in the automation’s Notification Settings > Runtime Error or Skipped Run box. An inactive automation can’t run again until it’s fixed and reactivated. This feature is turned on for all accounts and can’t be turned off.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Automatically Deactivated Automations

When an automation fails repeatedly over an extended time period, the automation is deactivated to improve system stability and performance. When an automation is deactivated, you receive an email notification to the email address entered in the automation’s Notification Settings > Runtime Error or Skipped Run box. An inactive automation can’t run again until it’s fixed and reactivated. This feature is turned on for all accounts and can’t be turned off.

An automation is deactivated when it meets both of these criteria.

- Fails at least 30 consecutive times
- Has a 100% failure rate for at least 30 days

Failures caused by system errors don't count toward either of these metrics.

To identify an error’s cause, locate the failed automation in the Overview section of Automation Studio. Errors are listed in the Progress column and appear in red. Hover over an error to view the cause.

After you fix the automation, go to the Workflow tab for that automation, and select **Active** to reactivate it.