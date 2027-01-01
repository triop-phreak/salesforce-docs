---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daca7ed9ac55e4b4ebd5aa237c05bc959b9dd3c6a45d1883670d576c1083352e
title: Viewer Access to Report and Dashboard Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/analytics_folder_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 668c9e9b8cbdc69e051c700bdcbe7d6d1313804389a07f76c28c44390cf1d411
description: Viewer access allows you to view the reports or dashboards in a folder, but doesn't determine access to folder contents. Permissions set for the reports and dashboards themselves determine your access to the contents. For example, if you have Viewer access to a reports folder and Create and Customize Reports permission to a report in the folder, you can rename or delete the report.
products:
  - Cross Cloud
release: "264"
---
# Viewer Access to Report and Dashboard Folders

Viewer access allows you to view the reports or dashboards in a folder, but doesn't determine access to folder contents. Permissions set for the reports and dashboards themselves determine your access to the contents. For example, if you have Viewer access to a reports folder and Create and Customize Reports permission to a report in the folder, you can rename or delete the report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

All users have at least Viewer access to report and dashboard folders that have been shared with them. Some users have administrative user permissions that give them greater access. Guest users and Community Portal users can’t access report and dashboard folders.

View access is useful in a case such as the following. Samir is a sales rep who likes to start his day by checking his position on the sales leader board, which appears on the Master Sales dashboard. He has to refresh the dashboard to get the latest standings, so he must view the data in the underlying reports. But he doesn’t want to edit the reports or the dashboard. All he needs is Viewer access to the folder that contains the Master Sales dashboard.