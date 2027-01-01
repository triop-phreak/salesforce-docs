---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d77756f8302ad1da1ff431c34f40fd68c95b0c1d6738e5469053f2f4faddbf8
title: Prepare for Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard Retirement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_productivity_eac_reports_retire_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_eac_reports_retire_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eba20ebf6733791604bd0504553de3bc9fa4091bb4a4f360ce99d9418174e98e
description: Before these tools retire, we recommend turning on Sync Email as Salesforce Activity for Einstein Activity Capture and configuring reports to explore data captured from email.
products:
  - Cross Cloud
release: "264"
---
# Prepare for Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard Retirement

Before these tools retire, we recommend turning on Sync Email as Salesforce Activity for Einstein Activity Capture and configuring reports to explore data captured from email.

**Where:** Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard are available in Lightning Experience in Starter, Professional, Enterprise, Unlimited, Einstein 1 Sales, and Agentforce 1 Sales editions. They’re also available with the Einstein for Sales, Sales Engagement, and Revenue Intelligence add-ons.

**Why:** Starting in Summer ’25, Einstein Activity Capture can sync and store email data as Task and EmailMessage object records. With this new data structure you can explore and use email activity data with standard reports, SOQL, automation workflows, and APIs.

Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard aren’t available unless previously turned on. Additionally, data from these reporting tools that appears in other features, including Prospecting Center, Pipeline Inspection, and Einstein Conversation Insights, aren’t available unless previously configured. This change affects other features that use Einstein Activity Capture data, including Prospecting Center, Pipeline Inspection, and Einstein Conversation Insights.

Objects related to Activity 360 Reporting data are also scheduled to retire: UnifiedEmail, UnifiedEmailParticipant, UnifiedMeeting, UnifiedMeetingParticipant, UnifiedTask, and UnifiedTaskParticipant.

Activity 360 Reporting, Activity Metrics, Activities Analytics Dashboard, and related data aren’t available. These tools aren’t compatible with email synced as activity data.

**How:** To turn on Sync Email as Salesforce Activity, update Einstein Activity Capture and migrate previously captured email. Use the Update & Migrate option available in Setup. Sync Email as Salesforce Activity is enabled by default if you turned on Einstein Activity Capture in Summer ’25 or later.

#### See Also

- [_Salesforce Help:_ Considerations for Sync Email as Salesforce Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_e2c_considerations.htm&language=en_US)
- [_Salesforce Help:_ Considerations for Activity 360 Reporting](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_considerations.htm&language=en_US)
- [_Salesforce Help:_ Considerations for Using Activity Metrics](https://help.salesforce.com/s/articleView?id=sales.aac_activity_metrics_considerations.htm&language=en_US)
- [_Salesforce Help:_ Guidelines for Using Analytics Activities Dashboard](https://help.salesforce.com/s/articleView?id=sales.aac_activities_dashboard_considerations.htm&language=en_US)