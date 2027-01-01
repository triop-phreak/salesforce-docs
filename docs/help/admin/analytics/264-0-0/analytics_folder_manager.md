---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32342e511d8ea8915bd35548734581fe543af36894227c30a4e3420f7f10517b
title: Manager Access to Report and Dashboard Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/analytics_folder_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b804b552b103d7748d729d923d545bd2e817358ca19f7299dd7b85c4487100dd
description: Manager access allows you to view, share, save, rename, and delete the reports or dashboards in a folder, but does not determine access to folder contents. Permissions set for the reports and dashboards themselves determine your access to the folder contents. For example, if you have Manager access to a folder and Run Reports permission to a report in the folder, you can run the report, but not edit or delete it.
products:
  - Cross Cloud
release: "264"
---
# Manager Access to Report and Dashboard Folders

Manager access allows you to view, share, save, rename, and delete the reports or dashboards in a folder, but does not determine access to folder contents. Permissions set for the reports and dashboards themselves determine your access to the folder contents. For example, if you have Manager access to a folder and Run Reports permission to a report in the folder, you can run the report, but not edit or delete it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

Manager access is useful in a case such as the following. Alan is a sales administrator who manages too many reports to pay attention to them all individually. He creates a report folder called Regional Reports. As the creator, he has Manage rights to the folder. He gives Sales Reps, a public group, Viewer access. And he makes Allison, the sales manager, another Manager on the folder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note You can’t give Manager access to standard report folders. By default, all users get Viewer access to these folders.