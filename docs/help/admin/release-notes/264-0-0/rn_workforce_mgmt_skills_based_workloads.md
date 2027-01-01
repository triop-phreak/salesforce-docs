---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eee6d4acce026f56b7259c19c95cd7fc4b5780def83a80dcb95d007759afa47
title: Forecast Demand with Skills-Based Workloads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_workforce_mgmt_skills_based_workloads.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_workforce_mgmt_skills_based_workloads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62928337797d4af42ab1c4978c7ddbc5e74fe777ec6df178a252b8068d6a2060
description: Create forecasts from completed workloads to predict future demand, including skill- and skill-group-level demand. Review historical and forecasted Volume and Average Handle Time by interval, channel, and skill group to support workforce planning.
products:
  - Cross Cloud
release: "264"
---
# Forecast Demand with Skills-Based Workloads

Create forecasts from completed workloads to predict future demand, including skill- and skill-group-level demand. Review historical and forecasted Volume and Average Handle Time by interval, channel, and skill group to support workforce planning.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions. Workforce Management is available for an additional cost as an add-on license.

**Who:** Users with the Workforce Engagement Analyst and Workforce Engagement Planner permission sets can view and create forecasts.

**How:** To create a forecast, open **Intelligent Forecasts** from the App Launcher and select a completed workload, historical data range, forecast duration, model, and interval. For skills-based workloads, the forecast reflects the skill groups and other dimensions of the workload you selected.

If you select a historical date range that extends beyond the workload's available data, Salesforce updates the workload before processing the forecast. After Salesforce creates the forecast, view historical and forecasted demand in graphical or tabular form, and filter by measure, workload type, or other dimensions.