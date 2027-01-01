---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdd704ee73ff292659f6982b7a01ce8ad171e1e7f8d2cf340a3da7f52d6aa8cc
title: Simplify Multi-Year Quoting by Using a Guided Ramp Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_transaction_management_guided_ramp_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_guided_ramp_schedules.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae5ef321df7af78f122edcafaf325a77c10bee4bdc4e984f9deb3b57dc9643d1
description: Use a guided flow to generate multi-year ramp schedules instead of manually cloning segments. Include trial periods, and select whether to place prorated segments at the beginning or end of a contract to align with your customer's needs. Sales reps can preview and fine-tune the entire schedule before saving changes to the quote.
products:
  - Cross Cloud
release: "262"
---
# Simplify Multi-Year Quoting by Using a Guided Ramp Schedule

Use a guided flow to generate multi-year ramp schedules instead of manually cloning segments. Include trial periods, and select whether to place prorated segments at the beginning or end of a contract to align with your customer's needs. Sales reps can preview and fine-tune the entire schedule before saving changes to the quote.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** In Setup, find and select **Revenue Settings**. Turn on Ramp Deals for Groups in Quotes and Orders and Multiple Ramp Schedules Per Transaction. In Set Up Flow for Creating Ramp Schedules, provide the API name of the flow to use when creating a ramp schedule.

To use trial segments, turn on Trial Segments for Group Ramp Schedules.

#### See Also

- [_Salesforce Help_: Create a Ramp Schedule with Trial or Prorated Segments (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.qocal_ramp_schedule_with_trial_and_proration_segments.htm&language=en_US)