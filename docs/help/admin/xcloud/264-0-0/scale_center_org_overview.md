---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db6f911097446d31cf6ff6e53b918a186e4217e1c144c28bbcd1a6af5689c65e
title: Org Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_center_org_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_center_org_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ebe27fec5d6ac31b827ee23c40ab775dcf1d2c11d0a329770eb0227be9492095
description: Use the Org Overview page to monitor org health, identify peak usage, and review recommendations for optimizing performance.
products:
  - Cross Cloud
release: "264"
---
# Org Overview

Use the Org Overview page to monitor org health, identify peak usage, and review recommendations for optimizing performance.

Considerations

- Review the Summary of Peak Hour Last Week for key takeaways and errors.
- Run the Analyze Org Health report to get detailed peak hour insights.
- Prioritize fixing critical issues like high average run time and counts.

To monitor your organization's health:

1. From Setup, in the Quick Find box, enter Scale Center, then click **Org Overview**.
2. Review the Summary of Peak Hour section to see your highest Requests Per Second (RPS) and error anomalies like Row Locks and Concurrent Apex errors.
3. Click **Analyze Critical Issues** to trigger a scan of your top performance blockers.

![Org Overview Categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Org Overview Categories

 
| Insight | Definition |
| --- | --- |
| Slow Apex Classes | Identifies the most dominating Apex entry points with high average run time. Reduce the average run time for these entry points to prevent software failure and improve the user experience. |
| Expensive SOQL Queries | Highlights the highest contributors to the overall DB CPU time. Fix these SOQLs to improve the efficiency and scalability of your app’s database interactions. |
| Critical Apex Errors | Resolve these errors to eliminate bad user experiences and increase overall system efficiency. |