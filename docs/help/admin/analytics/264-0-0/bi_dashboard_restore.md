---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c822ed1527296e2f376dd8afb18f75bba22a35560717cdb3ca564873763d697c
title: Restore a Previous Version of a Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_restore.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_restore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4695435fb9173e77d78a95b1a117fe5a9d648cff16ee25fa9edfb5b8d1c9244
description: CRM Analytics uses version history to back up dashboard versions when you edit them so you can restore a previous version.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Restore a Previous Version of a Dashboard

CRM Analytics uses version history to back up dashboard versions when you edit them so you can restore a previous version.

Here’s how to restore a previous version of a dashboard.

1. Click the ![Dashboard ... icon at upper right](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_dotdotdot.png) button at upper right.
    
    ![Click the ... icon at upper right to view a dashboard's history](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_version_history.png)
2. Select the **Version** tab to see a list of previous versions of the dashboard.
    
    ![Dashboard version history list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_version_history_list.png)
3. Click the links (**Change 1**, **Change 2**, and so on) to view previous versions. The text under the links provides a brief description of the version if one was added to the **Version History** field the last time someone saved the dashboard.
4. When you see the one you want to restore, click the disk icon and then click **Save**. It’s a good idea to enter a brief description of what’s unique about this version in the **Version History** field for future reference.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)

Warning When you restore a previous version, the dashboard doesn’t run as expected if it depends on a dashboard, dataset, or lens that’s been deleted. If you get an error when you load a restored version of a dashboard, try restoring older versions until you get one that works. You can use that one as a starting point to rebuild the dashboard with errors.

For details, see [Backup and Restore Previous Versions of Analytics Assets with History API](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.html).