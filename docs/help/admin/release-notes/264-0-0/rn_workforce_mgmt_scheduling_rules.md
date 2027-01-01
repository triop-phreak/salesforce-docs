---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ca2425c71cd73a2a2fbc8fe461bd1610cedf9110c1042e50570b671a4e8077a
title: Balance Rest and Coverage with More Scheduling Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_workforce_mgmt_scheduling_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_scheduling_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd8b170be6b2de80538ba9f0e223641a07b27eed9f8c802f15ef358d3092964c
description: Configure Rest Between Shifts, Rest Between Weeks, and Multiple Breaks rules to give schedule optimization more control over rest and coverage. Optimization enforces minimum rest between consecutive shifts and weeks, staggers breaks within set time windows, and schedules work and breaks at 15-minute intervals for greater precision.
products:
  - Cross Cloud
release: "264"
---
# Balance Rest and Coverage with More Scheduling Rules

Configure Rest Between Shifts, Rest Between Weeks, and Multiple Breaks rules to give schedule optimization more control over rest and coverage. Optimization enforces minimum rest between consecutive shifts and weeks, staggers breaks within set time windows, and schedules work and breaks at 15-minute intervals for greater precision.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license.

**Who:** Users with the Workforce Engagement Planner or Workforce Engagement Admin permission set can configure scheduling rules and optimize schedules.

**How:** Create a scheduling rule and select **Rest Between Shifts**, **Rest Between Weeks**, or **Multiple Breaks** as the rule type. Configure the required rest values, or, for Multiple Breaks, the duration and valid time window for each break.