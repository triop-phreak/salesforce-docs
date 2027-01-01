---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e2d4e46a278f503f57ed78b1df423a92f8e01cf146ce9612b86c7e4d0dda190
title: Why was a recipe unscheduled?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_integrate_troubleshoot_recipes_unscheduled.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_integrate_troubleshoot_recipes_unscheduled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9af308362cdf83aade949b2f1e9d126d44760c5368b0ca4da7ae0e620e395051
description: When a user is deactivated, the recipes in which they made the most recent modification are unscheduled to prevent unnecessary runs.
products:
  - Cross Cloud
release: "264"
---
# Why was a recipe unscheduled?

When a user is deactivated, the recipes in which they made the most recent modification are unscheduled to prevent unnecessary runs.

A recipe is automatically unscheduled when its Last Modified By user is deactivated. To avoid this situation, check the recipes’ Last Modified By column in Data Manager before deactivating the user. Reschedule the recipes that the user modified. If a recipe is unscheduled, create a schedule with an active user.