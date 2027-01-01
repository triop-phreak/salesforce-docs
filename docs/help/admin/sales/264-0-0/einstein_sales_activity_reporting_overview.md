---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e255f88c98eb4e705a6c7a4ff76078d04679aec7095de0f777ee9c44154337cc
title: Report on Einstein Activity Capture Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_sales_activity_reporting_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83ebdedcf207c60e1337a0ee4f4c1f3006d2b02734946976d75d75e378ffe1b1
description: Use standard reports to keep an eye on all your activities and customer interactions. Turn on Activity 360 Reporting to enable reporting objects that unify your automatically captured data from Einstein Activity Capture with all your other activity data, such as calls, manually logged tasks, and emails. View the out-of-the-box dashboard and reports to easily monitor your team’s activity. Trigger flows from Activity 360 Reporting data to automate your business processes.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Report on Einstein Activity Capture Data

Use standard reports to keep an eye on all your activities and customer interactions. Turn on Activity 360 Reporting to enable reporting objects that unify your automatically captured data from Einstein Activity Capture with all your other activity data, such as calls, manually logged tasks, and emails. View the out-of-the-box dashboard and reports to easily monitor your team’s activity. Trigger flows from Activity 360 Reporting data to automate your business processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Agentforce 1 Sales Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions and for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Starting in Summer ’25, Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard aren’t available unless previously set up. Additionally, data from these reporting tools that appear in other features, including Pipeline Inspection and Einstein Conversation Insights isn’t available unless configured before Summer ’25. If you’re already using Activity 360 Reporting, Activity Metrics, Activities Analytics Dashboard, or related data, you can continue to do so until these tools are retired. To explore email data added by Einstein Activity Capture after Summer ’25, make sure you [sync email as salesforce activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&language=en_US) and use Salesforce Activity reports. See [Considerations for Sync Email as Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&type=5&language=en_US) and [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

Activity 360 Reporting turns on unified reporting objects that aggregate your activity and insight data.

The UnifiedActivity object stores all your activities, from manually logged to automatically captured sources. For example, it includes calls from Einstein Conversation Insights, tasks, events, and emails both manually logged and captured by Einstein Activity Capture. Type-specific objects, such as UnifiedTask, helps you create reports that are specific to a particular activity type.

- Unified Activities: All activity data across all channels
- Unified Emails: Emails from Einstein Activity Capture and emails from manual logging
- Unified Tasks: Tasks from manual logging
- Unified Voice Calls: Calls from Einstein Conversation Insights and calls from manual logging
- Unified Video Calls: Videos from Einstein Conversation Insights
- Unified Meetings: Events synced from Einstein Activity Capture and events from manual logging

Insights include data from these sources.

- Insights on emails from Einstein Activity Capture
- Conversation Insights on voice and video calls from Einstein Conversation Insights

- **[Considerations for Activity 360 Reporting](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_considerations.htm&release=264.0.0&type=5)**  
    Learn what to expect when you turn on Activity 360 reporting for Einstein Activity Capture (EAC).
- **[Set Up Activity 360 for Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_setup_activity_reporting.htm&release=264.0.0&type=5)**  
    Get set up to use Activity 360 reporting, Pipeline Inspection deal insights, and automated actions triggered by email insights. Prepare your Salesforce org to use standard reports so that sales managers can monitor their team’s activities across all channels, such as emails, email and call insights, or manually and automatically captured tasks.
- **[Get Started with Activity 360 Reports](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_quick_start.htm&release=264.0.0&type=5)**  
    Use the provided Activity 360 reports, or clone the reports to meet your business needs. Review the suggestions and tips for custom report types to help you create your own reports and dashboards.
- **[Activities Analytics Dashboard](https://help.salesforce.com/s/articleView?id=sales.aac_dashboard_parent.htm&release=264.0.0&type=5)**  
    The Activities analytics dashboard provides a summary of sales activities, including activities added manually and with Einstein Activity Capture.
- **[Activity Metrics](https://help.salesforce.com/s/articleView?id=sales.aac_activity_metrics.htm&release=264.0.0&type=5)**  
    If you use Einstein Activity Capture, Activity Metrics gives you all the information you need about your activity data. When you include Activity Metrics fields on list views, page layouts, reports, triggers, processes, and so forth, the data reflects activities that were added to Salesforce manually and by Einstein Activity Capture.

#### See Also

- [Monitor Einstein Activity Capture Operations](https://help.salesforce.com/s/articleView?id=sales.eac_setup_status_and_metrics.htm&release=264.0.0&type=5 "Use the Einstein Activity Capture Status and Metrics page to monitor user connections and status, and review event and email sync reports.")
- [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&release=264.0.0&type=5 "Eliminate manual data entry and transform a list of engagements into action. Einstein Activity Capture syncs your Microsoft or Google account with Salesforce, linking email and calendar activities to the relevant contacts, leads, and opportunities. Einstein Activity Capture gives your team and AI agents the critical context needed to make their next move.")
- [_Developer Guide_: UnifiedActivity Object Reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unifiedactivity.htm)