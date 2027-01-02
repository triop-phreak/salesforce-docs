---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 991394e36d640b380319a6527349d99100f09717ae6b85b59a488f46afab6baa
title: Monitor Site Activity
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/en-gb/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 218f0a6705b116e736062fc72f3c16ccc75aee7cb6291ca8869e515f21ff9b9d
description: Monitor site activity with administrative views and Admin Insights.
---
[Skip to main content](#main-content)

# Monitor Site Activity

Monitor site usage and activity with these pre-built administrative views and data sources.

- **Admin Views:** The set of embedded dashboards you can access from the Status page. They show near real-time information about what's happening on your site. You can use them to see site activity, but you can't change or subscribe to them.

- **Admin Insights:** The data sources and starter workbook published in the Admin Insights project on your site. The data updates daily and can be used to build custom admin dashboards for your organisation.

To audit your data for security or custom analytics, get tenant and site event logs using these additional features.

- **Tableau Cloud Manager (TCM) REST API:** The platform data methods get tenant and site event logs. Users with a Cloud Administrator role can access these events using any client capable of making API calls. For more information, see [Platform Data](https://help.tableau.com/current/api/cloud-manager/en-gb/docs/platform_data.html) in TCM REST API Reference.
- **Activity Log:** The Activity Log sends site event logs to an Amazon Simple Storage Service (S3) bucket for analysis. To use Activity Log, you must have an Amazon Web Services (AWS) account, an Amazon S3 bucket to receive data and an AWS Key Management Service (KMS) key. For more information, see [Activity Log](https://help.tableau.com/current/online/en-gb/activity_log_overview.htm).

## Other articles in this section