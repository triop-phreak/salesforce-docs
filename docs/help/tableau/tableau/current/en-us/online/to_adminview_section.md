---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b493d94644103bd21d0b7e38c0b0a0f3f7ab0e518975d954f1f3a537abb746a
title: Monitor Site Activity
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/en-us/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a68f752284b41314bfb5deb1bdac92aa8944d0e12450a53b9fa387d86e89f70c
description: Monitor site activity with administrative views and Admin Insights.
---
[Skip to main content](#main-content)

# Monitor Site Activity

Monitor site usage and activity with these prebuilt administrative views and data sources.

- **Admin Views:** The set of embedded dashboards you can access from the Status page. They show near real-time information about what's happening on your site. You can use them to see site activity, but you can't change or subscribe to them.

- **Admin Insights:** The data sources and starter workbook published in the Admin Insights project on your site. The data updates daily and can be used to build custom admin dashboards for your organization.

To audit your data for security or custom analytics, get tenant and site event logs using these additional features.

- **Tableau Cloud Manager (TCM) REST API:** The platform data methods get tenant and site event logs. Users with a Cloud Administrator role can access these events using any client capable of making API calls. For more information, see [Platform Data](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html) in TCM REST API Reference.
- **Activity Log:** The Activity Log sends site event logs to an Amazon Simple Storage Service (S3) bucket for analysis. To use Activity Log, you must have an Amazon Web Services (AWS) account, an Amazon S3 bucket to receive data, and an AWS Key Management Service (KMS) key. For more information, see [Activity Log](https://help.tableau.com/current/online/en-us/activity_log_overview.htm).

## Other articles in this section