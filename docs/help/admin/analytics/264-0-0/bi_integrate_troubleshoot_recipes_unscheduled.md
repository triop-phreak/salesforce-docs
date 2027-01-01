---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: beff7d2ca3a436324e2b66fbac4b7863b411ec924cd935b8c5edbca9a18f7ec1
title: Why was a recipe unscheduled?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_troubleshoot_recipes_unscheduled.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_troubleshoot_recipes_unscheduled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b61a338bcfb32469fbc20f015690e2420cac8d60f2bea687522c206b7ff82900
description: When a user is deactivated, the recipes in which they made the most recent modification are unscheduled to prevent unnecessary runs.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Why was a recipe unscheduled?

When a user is deactivated, the recipes in which they made the most recent modification are unscheduled to prevent unnecessary runs.

A recipe is automatically unscheduled when its Last Modified By user is deactivated. To avoid this situation, check the recipes’ Last Modified By column in Data Manager before deactivating the user. Reschedule the recipes that the user modified. If a recipe is unscheduled, create a schedule with an active user.

Unscheduling when a user is deactivated also affects dataflows.