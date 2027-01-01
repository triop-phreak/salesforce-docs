---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d6c0cdfa339122e55926636ce60826f78c9908dc6207d950b4afa578f778e2
title: Monitor Momentum User Connectivity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c9878d190015f2db86cd1622172cf0609a8d3c3849012502abe602faf428411
description: Monitor the user connections from their connected activity provider accounts to Momentum.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Monitor Momentum User Connectivity

Monitor the user connections from their connected activity provider accounts to Momentum.

Status & Metrics only includes data about the account connection to the activity platform, calendar sync, and email capture. Video call connection and recording metrics aren’t available. To monitor the number of available licenses, use the Momentum settings in Salesforce Go.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Although the Status & Metrics page is located under Einstein Activity Capture, the metrics apply to Momentum.

1. From Setup, in Quick Find, enter and select **Einstein Activity Capture**.
2. Select **Status & Metrics**.
    
    ![The Status & Metrics for Momentum are in the Einstein Activity Capture section of Setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/momentum/mci_monitor_setup_node.png)
3. Go to the different tabs to monitor the connection and create reports.

The **Connection Status** tab shows which Momentum users are active or need attention and the last data capture date and time.

**User Status** shows information about each Momentum user’s account connection. If a user’s Connected Account Status is Needs Attention, you see details about the issue and ways to fix it. The default view shows a maximum of 500 Momentum users who are a part of a configuration. To refine your results, search for a user or filter by status. The Synced Today metrics are updated after 12:00 AM local time.

The **Reports** tab helps you monitor event and email sync times and statuses for the last 7 days. View event and email failure sync reports to understand the reason for the failure and determine next steps to resolve them. Admins can use these reports to self-diagnose and identify potential issues in setup or configuration.

The daily event sync time reports exclude no-operations events. No-operations events are non-meaningful changes that don't result in an actual update to the event in Salesforce. By excluding no-operations events, event sync times reflect only meaningful events. Salesforce admins can accurately assess whether the system processes significant events within published performance times.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If private event sync isn't turned on in the configuration, private events are considered no-operations events.