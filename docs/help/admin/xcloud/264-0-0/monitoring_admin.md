---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f60ab6573b779db28fae6d0dbad94773c5124ca8257a87c6e78ad2fc4668ce7d
title: Monitor Your Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/monitoring_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.monitoring_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc1378d1281cc84dae563d56f263aa9b6c0a9773773fda9ecea78ca9800d3d9f
description: Salesforce provides a variety of ways to keep tabs on org activity so that you can make sure you're moving in the right direction.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Monitor Your Organization

Salesforce provides a variety of ways to keep tabs on org activity so that you can make sure you're moving in the right direction.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Setup with Agentforce can help you monitor your Salesforce org. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Org Health and Usage in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_org_health_usage.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note For information about features for monitoring and auditing security changes and events, see [Monitor and Audit Security in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_audit.htm&language=en_US).

- **[Monitor Org Health and Usage in Setup](https://help.salesforce.com/s/articleView?id=xcloud.setup_org_health_usage.htm&release=264.0.0&type=5)**  
    Org Health and Usage in Setup provides insight into the health of your org and opportunities to improve it. The dashboard ranks metrics for security, performance, trust, usage, and more based on severity, so the metrics that need your attention appear first.
- **[The System Overview Page](https://help.salesforce.com/s/articleView?id=xcloud.dev_force_com_system_overview_page.htm&release=264.0.0&type=5)**  
    The system overview page shows usage data and limits for your organization, and displays messages when you reach 95% of your limit (75% of portal roles).
- **[Data and Storage Resources](https://help.salesforce.com/s/articleView?id=xcloud.admin_monitorresources.htm&release=264.0.0&type=5)**  
    View your Salesforce org’s storage limits and usage from the Storage Usage page in Setup.
- **[Get Adoption and Security Insights for Your Organization](https://help.salesforce.com/s/articleView?id=xcloud.adoption_security_metrics.htm&release=264.0.0&type=5)**  
    The Lightning Usage App lets you monitor adoption and usage of Lightning Experience in your org, with metrics such as daily active Lightning Experience users and the most visited pages in Lightning Experience. In addition, the app lets you monitor login metrics in your org. See how many users are logging in with your org’s various identity services, including Multi-Factor Authentication (MFA) and Single Sign-On (SSO).
- **[Manage Real-Time Event Monitoring Events](https://help.salesforce.com/s/articleView?id=xcloud.event_monitoring_monitor_events_with_event_manager.htm&release=264.0.0&type=5)**  
    Manage streaming and storage settings for Real-Time Event Monitoring events declarative with the Event Manager. You can also manage settings programmatically with the Metadata API. Real-Time Event Monitoring helps you monitor and detect standard events in Salesforce in near real-time. You can store the event data for auditing or reporting purposes. You can create transaction security policies using Condition Builder—a point-and-click tool—or Apex code.
- **[Monitor Training History](https://help.salesforce.com/s/articleView?id=xcloud.monitoring_training_history.htm&release=264.0.0&type=5)**  
    As an administrator, you want to know that your team is learning how to use Salesforce effectively. The Training Class History shows you all of the Salesforce training classes your users have taken.
- **[Field Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail.htm&release=264.0.0&type=5)**  
    Field Audit Trail extends the capabilities of Field History Tracking, so you can keep field history data indefinitely. Use Field Audit Trail to maintain a comprehensive historical record of field changes (up to 200 tracked fields per object) and to ensure data integrity and compliance with industry standards. Field History Tracking data and Field Audit Trail data don’t count against your data storage limits.
- **[Field History Explorer](https://help.salesforce.com/s/articleView?id=xcloud.field_history_explorer.htm&release=264.0.0&type=5)**  
    With Field History Explorer, you can search for a specific record to view history changes for all tracked fields on that record. The information provides a detailed audit trail, showing who changed what and when, providing you with a built-in experience for visualizing historical changes and streamlines audit workflows. Field History Explorer is available to Field Audit Trail and Shield customers via the Shield app.
- **[Add the Field History Explorer Lightning Component](https://help.salesforce.com/s/articleView?id=xcloud.field_history_explorer_lightning_component.htm&release=264.0.0&type=5)**  
    Add the Lightning component to a record page to view the audit trail of tracked field changes, who changed what and when, without leaving the record.
- **[Monitoring Scheduled Jobs](https://help.salesforce.com/s/articleView?id=xcloud.data_monitoring_jobs.htm&release=264.0.0&type=5)**  
    The All Scheduled Jobs page lists all reporting snapshots, scheduled Apex jobs, and dashboards scheduled to refresh.
- **[Monitor Background Jobs](https://help.salesforce.com/s/articleView?id=xcloud.monitoring_background_jobs.htm&release=264.0.0&type=5)**  
    You can monitor background jobs in your organization, such as when parallel sharing recalculation is running.
- **[Manage Bulk Data Load Jobs](https://help.salesforce.com/s/articleView?id=xcloud.monitoring_async_api_jobs_overview.htm&release=264.0.0&type=5)**  
    You can create update, or delete a large volume of records with the Bulk API, which is optimized for processing large sets of data. It makes it simple to load, update, or delete data from a few thousand to millions of records.