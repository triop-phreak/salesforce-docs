---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd4d4024f97c00d044e78fceacd453918f32320d34b78b4896bb117f043b0e24
title: Improve Auto Task Step Behavior by Passing Custom Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dro_customize_auto_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_customize_auto_task.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07dd64bd0649ca1339c1cf6c169f706a2aeddbdff1a2a2031a628b00ef49026f
description: Pass custom, step-specific configuration values directly from Dynamic Revenue Orchestrator (DRO) auto tasks to Salesforce Flow. Build reusable flow templates with conditional branching logic instead of creating separate flows with minor variations. For example, you can send different email content, such as friendly or harsh reminders, or pass specific milestone durations by using the configuration value.
products:
  - Cross Cloud
release: "262"
---
# Improve Auto Task Step Behavior by Passing Custom Parameters

Pass custom, step-specific configuration values directly from Dynamic Revenue Orchestrator (DRO) auto tasks to Salesforce Flow. Build reusable flow templates with conditional branching logic instead of creating separate flows with minor variations. For example, you can send different email content, such as friendly or harsh reminders, or pass specific milestone durations by using the configuration value.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** When the flow runs, DRO passes the configuration value entered in the Custom Config Parameter field on the Fulfillment Step or Fulfillment Step Definition to the stepConfigParam flow variable.

#### See Also

- [_Salesforce Help_: Fulfillment Step Types](https://help.salesforce.com/s/articleView?id=ind.fulfillment_step_types.htm&language=en_US)