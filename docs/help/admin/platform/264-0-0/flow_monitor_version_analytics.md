---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa7aa27342046161b5d6a96ae486a0c81e3f33c6eb25f3aa374847a42431c2a7
title: View Flow Version Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_monitor_version_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_monitor_version_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84b4513f53b591ab6004b9af32ee91a2d683516f5974faaecbb509d40d0a7d76
description: Monitor overall flow version performance with comprehensive analytics showing run statuses, individual progression, and detailed execution data in summary dashboards.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Flow Version Analytics

Monitor overall flow version performance with comprehensive analytics showing run statuses, individual progression, and detailed execution data in summary dashboards.

Before viewing flow version analytics, make sure you have the required permissions and setup:

- To view flow version analytics, you need the Marketing Cloud Admin and Marketing Cloud Manager permission sets.
- You must have installed Flow Performance with Data 360 integration. See Set Up Flow Performance.
- You need the Tableau Next Included App Business User permission set or higher-level permissions to access detailed dashboards.
- Flow version analytics data is available only for marketing flow types with Data 360 element-level logging enabled: automation-event triggered, activation-triggered, and segment-triggered flows.
- Flow version analytics data requires Data 360 storage and may impact your credit consumption.
- Flow version analytics data is retained based on your Data 360 data retention settings.

Use flow version analytics to monitor overall flow health and understand how your flow version is performing:

- Monitor flow completion rates: See how many individuals are progressing through your flow vs. getting stuck or encountering errors
- Track run statuses: Understand the distribution of completed, in-progress, stopped, error, and paused flow runs
- Analyze execution patterns: Review detailed element-by-element execution data across all individuals and runs
- Identify performance issues: Spot trends in error rates, processing delays, or bottlenecks affecting multiple users
- Share insights with stakeholders: Provide comprehensive flow performance data to non-technical team members

Version analytics provide a complete overview of all flow activity, combining summary metrics with detailed execution data for comprehensive flow monitoring and optimization.

1. Open a flow that has completed runs in Flow Builder.
2. Click ![View Additional Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_view_additional_analytics.png) on the canvas.
3. Select View Flow Version Run Analytics from the dropdown menu.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note Using this feature consumes Data 360 credits, which can increase your bill. Learn more about the billing impact of Data 360-powered features.
    
    This action opens the Performance tab, which shows overview metrics including flow run status distribution (donut chart), individual processing progress (started vs. completed), and total runs count.
4. Review the detailed analytics dashboard for complete flow analysis. The dashboard includes summary metrics plus a comprehensive data table showing every element run for every individual, with columns for person details, element information, run statuses, timestamps, path assignments, and error descriptions.

The version analytics provide a complete view of your flow's performance across all runs and individuals. Use the summary metrics to quickly assess overall flow health, and dive into the detailed data table to investigate specific patterns, errors, or performance issues. The comprehensive execution data helps you understand how individuals progress through your flow and identify opportunities for optimization.