---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 866e3d86ef60097fb4c954b6d285b74d9e9a2a7a03bb030809648bf6a63185f4
title: Deployment Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/deployment_insights_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.deployment_insights_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f737ccb00004666ab4768253892a54f83b69288da5a5dfe090a2ef0429668044
description: Compare org performance before and after deployment to identify regressions introduced by recent changes.
products:
  - Cross Cloud
release: "264"
---
# Deployment Insights

Compare org performance before and after deployment to identify regressions introduced by recent changes.

Considerations

- Deployment data is available starting 4 days after your org opts in to Scale Center.
- Deployments from the last 30 days (up to yesterday) are available for analysis.
- If no deployments appear, check back after you run a deployment.
- Wait at least 24 hours after deployment completion before generating a report.
- Deployment Insights analyzes a 7-day window: the 3 days before the deployment, the deployment day, and the 3 days after. If fewer than 3 days of post-deployment data are available, the report uses the maximum available time window.
- Peak hours are identified based on request volume spikes. If your org has low weekend traffic, peak hours are selected from high-activity weekdays instead to ensure accurate before-and-after comparisons. If your deployment occurs before a weekend, the analysis uses peak hours from high-traffic weekdays rather than low-activity weekend periods.
- All insights use the same peak-hour methodology, including errors, user experience, API performance, and infrastructure regressions.

To generate a deployment insights report:

1. From Setup, in the Quick Find box, enter Scale Insights, then click **Deployment Insights**.
2. Select a deployment from the last 30 days (up to yesterday).
3. Click **Generate Insight Report**.

![Deployment Insight Sections](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Deployment Insight Sections

 
| Section | Description |
| --- | --- |
| Successful Deployments and Failed Deployments | Displays a summary of deployment results over the last 30 days. |
| Change in Errors Before and After Deployment | Compares peak hour error counts from before and after deployment to help you identify whether the deployment increased or resolved errors. |
| Change in Performance Before and After Deployment | Compares performance metrics from peak traffic hours before and after deployment to assess the impact on your org. |
| Additional Insights on Errors, User Experience, API Performance, and Infrastructure Performance Regressions | Provides detailed information on regressions in these areas, including telemetry on how to optimize performance for recent deployments. |