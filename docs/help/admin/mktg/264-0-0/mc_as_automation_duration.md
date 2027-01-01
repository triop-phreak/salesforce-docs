---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a513dea24bf3300a0e1a2daca8c6bd3224acf5ec1e8d2597f4e78e9ccb0dee
title: Automation Duration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_automation_duration.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_duration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 788f7073fd519ddbdb01a91efe4c08d3b2e6da98f147db1a205cc662782dd004
description: When you schedule automations in Automation Studio, make sure that the duration and schedule are aligned to prevent system stability issues.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Automation Duration

When you schedule automations in Automation Studio, make sure that the duration and schedule are aligned to prevent system stability issues.

To ensure system stability, automations that run for more than 24 hours automatically stop when the next scheduled occurrence begins. Check the expected duration before you schedule automations that run for more than 24 hours.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example

- You schedule a daily automation to run for 36 hours. When the next instance starts, the previous automation stops and produces no more data.
- You schedule a weekly automation to run for 36 hours. Because it only runs new instances every 2 days, this automation isn’t stopped because there’s enough time between occurrences.