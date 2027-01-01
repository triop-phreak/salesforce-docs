---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98235a8eeeee4693448f9fabd18ac6c5af95fb05ab9e830498fa665b290796a4
title: Monitor, Update, and Delete Auto-Installed Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_auto_install_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d549a8e20b9574c915c63cf4f688230ff6ce4e2490726323b9ead479a743d19
description: Templated CRM Analytics apps are automatically installed in Salesforce orgs via managed packages. Use the Auto-Installed App setup page to monitor the status of auto-install requests, view logs to troubleshoot auto-install issues, track app usage statistics, and update and delete auto-installed apps.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Monitor, Update, and Delete Auto-Installed Apps

Templated CRM Analytics apps are automatically installed in Salesforce orgs via managed packages. Use the Auto-Installed App setup page to monitor the status of auto-install requests, view logs to troubleshoot auto-install issues, track app usage statistics, and update and delete auto-installed apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

From Setup, in the Quick Find box, enter Auto-Installed Apps and then select **Auto-Installed Apps**.

![The main Auto-Installed Apps setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_setup.png)

The home page shows usage statistics for all auto-installed apps and a list of each app with basic details. To view app details and manage individual auto-installed apps, click the **Apps** tab. To view and manage auto-install requests, click the **Requests** tab. Clicking **Usage** hides and reveals the usage charts.

If there are no installed apps or auto-install requests in your org, the page shows that no apps, statistics, or requests are available.

![No installed apps exist in this org](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_auto_install_noapps.png)

Use the **Get More Apps** button to open App Exchange and find other CRM Analytics apps that are available for installation.

1. **[Auto-Install Usage](https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_statistics.htm&release=264.0.0&type=5)**  
    Track the average API calls per hour and the number of dataset rows used per day for all auto-installed apps and for each individual app.
2. **[Auto-Installed Apps](https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_apps.htm&release=264.0.0&type=5)**  
    Monitor and interact with installed apps on the Apps tab.
3. **[Auto-Install Requests](https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_requests.htm&release=264.0.0&type=5)**  
    Monitor and interact with auto-install requests on the Requests tab.