---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fb0221f1523e9063b8433d14c9d19074be17f2177d0cad3726370533ea42ffa
title: Access Levels for Report and Dashboard Folders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/analytics_folder_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bff66ee25bb65d5647af9c230e3eb239604a8177c6cb76a033cce032fce1800d
description: Each user, group, or role can have its own level of access to a report and dashboard folder. Viewers can see the data. Editors can determine what data is shown. Managers can control access.
products:
  - Cross Cloud
release: "264"
---
# Access Levels for Report and Dashboard Folders

Each user, group, or role can have its own level of access to a report and dashboard folder. Viewers can see the data. Editors can determine what data is shown. Managers can control access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_tip.png)

Tip If you’re not ready to share a report or dashboard, keep it in a personal folder that only you can access. The My Personal Custom Reports folder and the My Personal Dashboards folder are already set up for you. Create more folders if you need them. When you create a folder, it is accessible only to you and to users with administrative permissions, until you share it.

1. **[Viewer Access to Report and Dashboard Folders](https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_viewer.htm&release=264.0.0&type=5)**  
    Viewer access allows you to view the reports or dashboards in a folder, but doesn't determine access to folder contents. Permissions set for the reports and dashboards themselves determine your access to the contents. For example, if you have Viewer access to a reports folder and Create and Customize Reports permission to a report in the folder, you can rename or delete the report.
2. **[Editor Access to Report and Dashboard Folders](https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_editor.htm&release=264.0.0&type=5)**  
    Editor access allows you to view and save the reports or dashboards in a folder, but doesn't determine access to folder contents. Permissions set for the reports and dashboards themselves determine your access to the folder contents. For example, if you have Editor access to a folder and Run Reports permission to a report in the folder, you can run the report but not make changes.
3. **[Manager Access to Report and Dashboard Folders](https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_manager.htm&release=264.0.0&type=5)**  
    Manager access allows you to view, share, save, rename, and delete the reports or dashboards in a folder, but does not determine access to folder contents. Permissions set for the reports and dashboards themselves determine your access to the folder contents. For example, if you have Manager access to a folder and Run Reports permission to a report in the folder, you can run the report, but not edit or delete it.
4. **[Compare Access Levels for Report and Dashboard Folders](https://help.salesforce.com/s/articleView?id=analytics.analytics_folder_access_chart.htm&release=264.0.0&type=5)**  
    Use this chart for a quick view of what Viewer, Editor, and Manager access enables users to do with enhanced folder sharing for report and dashboard folders.
5. **[Enhanced Folder Sharing for Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_sharing_enable.htm&release=264.0.0&type=5)**  
    Enhanced folder sharing introduces new user permissions and changes each user’s access to existing reports and dashboards.
6. **[Access to Dashboard Folders](https://help.salesforce.com/s/articleView?id=analytics.access_dashboard_folders.htm&release=264.0.0&type=5)**  
    Permissions control folder access. Users must have certain permissions to access public, hidden, or shared dashboard folders.
7. **[Access to Report Folders](https://help.salesforce.com/s/articleView?id=analytics.access_report_folders.htm&release=264.0.0&type=5)**  
    Folder access is controlled by permissions. Users must have certain permissions to access public, hidden, or shared report folders.
8. **[User Permissions for Sharing Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_sharing_permissions.htm&release=264.0.0&type=5)**  
    Each level of access to a report or dashboard folder consists of a combination of user permissions. As an administrator, you can further fine-tune users’ access to dashboards and reports by assigning or removing one or more permissions.