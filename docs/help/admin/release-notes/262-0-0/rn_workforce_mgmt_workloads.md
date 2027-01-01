---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faadaaee3966acbe27c6b512e53e5739e3a3ad3dd725f4634e9e1f49a09768db
title: Define Reusable Workloads from Historical Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_workforce_mgmt_workloads.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_workloads.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dabee15402183606a953457fec4af469da8f47f04cffd379b6422a6de3f576aa
description: Use historical data from your Omni-Channel queues to build workloads for forecasting and workforce planning. Configure filters and aggregation settings to reflect your operational patterns. Workloads can be synced to append new data from the last update, so you can generate forecasts using the most recent information.
products:
  - Cross Cloud
release: "262"
---
# Define Reusable Workloads from Historical Data

Use historical data from your Omni-Channel queues to build workloads for forecasting and workforce planning. Configure filters and aggregation settings to reflect your operational patterns. Workloads can be synced to append new data from the last update, so you can generate forecasts using the most recent information.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license.

**Who:** Users with the Workforce Engagement Analyst and Workforce Engagement Planner permission sets can view and create workloads and forecasts.

**How:** From the App Launcher, find and select **Workloads**, and then click **New**. Walk through the steps to create a workload. To append new data, open a workload and click **Sync for Latest**. Time zones that don't use whole-hour UTC offsets (for example, UTC+5:30) aren't supported.