---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa84627b9e2e8f613880cb7eb15fcb73755d9db89233b4bbef0f185f9d075ca9
title: Monitor Site Activity
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/online/to_adminview_section.md
canonical_url: https://help.tableau.com/v0.0/online/en-gb/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72dd31a5fdfb697441784d2a0389621c6232b02ddfc990ba5bf85b7f96952eca
description: Monitor site activity with administrative views and Admin Insights.
---
[Skip to main content](#main-content)

# Monitor Site Activity

Monitor site usage and activity with these pre-built administrative views and data sources.

- **Admin Views:** The set of embedded dashboards you can access from the Status page. They show near real-time information about what's happening on your site. You can use them to see site activity, but you can't change or subscribe to them.

- **Admin Insights:** The data sources and starter workbook published in the Admin Insights project on your site. The data updates daily and can be used to build custom admin dashboards for your organisation.

To audit your data for security or custom analytics, get tenant and site event logs using these additional features.

- **Tableau Cloud Manager (TCM) REST API:** The platform data methods get tenant and site event logs. Users with a Cloud Administrator role can access these events using any client capable of making API calls. For more information, see [Platform Data](https://help.tableau.com/current/api/cloud-manager/en-gb/docs/platform_data.html) in TCM REST API Reference.
- **Activity Log:** The Activity Log sends site event logs to an Amazon Simple Storage Service (S3) bucket for analysis. To use Activity Log, you must have an Amazon Web Services (AWS) account, an Amazon S3 bucket to receive data and an AWS Key Management Service (KMS) key. For more information, see [Activity Log](https://help.tableau.com/v0.0/online/en-gb/activity_log_overview.htm).

## Other articles in this section