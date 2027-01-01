---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7ae71d06bf7ae5a6b0315131e9b3b1cea1a24216b933d3cd7acea723ac38cf4
title: Administrative Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_administrative.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_administrative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1cb544fa588849c97c041e135a1e321fae7c7de185be7cd19ccb2a284575bdb
description: Administrative reports help you analyze your Salesforce users, documents, and pending approval requests. You can report on the active Salesforce users and see who has been logging in.
products:
  - Cross Cloud
release: "264"
---
# Administrative Reports

Administrative reports help you analyze your Salesforce users, documents, and pending approval requests. You can report on the active Salesforce users and see who has been logging in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note You can see the Administrative Reports folder on the Reports tab only if you have the View Setup and Configuration permission. You don't need this permission to view the Administrative Reports report type—all users can view it and manage any document reports associated with that type. To view other types of reports associated with that type, such as user and approval request reports, you must have the permission.

## Special Features of Administrative Reports

Standard Reports

- The All Active Users report lists the active users in your organization and when they last logged in.
- The Users Logged in This Week report lists all the users who have logged in to Salesforce in the past 7 days. If Communities is enabled, you can add a Community column so that you can see which communities users have logged in to.
- The Documents report lists the documents within each document folder.
- The All Pending Approval Requests report lists the approval requests awaiting approval for each approval process. The My Delegated Approval Requests report is listed in the Activity Reports folder.
- If your organization uses territories, the User Territory Report in the Territory Reports folder summarizes the territories to which users have been assigned.

Report Types

- Create a custom report that lists your organization’s reports and the last time each report was used. Choose Administrative Reports and select Reports as the report type.
- If your organization uses Communities, you can report on login history for external members of your communities.
    1. Create a custom report.
    2. Select **Administrative Reports**.
    3. Select **Users** as the report type.
    4. Add Community to your report columns.
    5. Add a filter that includes profiles of community users.
- If your organization uses a Salesforce Customer Portal, you can report on Customer Portal users:
    1. Create a custom report.
    2. Choose **Administrative Reports**.
    3. Select **Users** as the report type.
    4. Add License Type, Profile, and Role to your report columns. You can’t report on roles for high-volume portal users because they don’t have roles.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
        
        Note Permission sets aren't supported.You can also add the Customer Portal Account field to your account reports to view which accounts have contacts enabled to use the portal.
- You can create custom report types from which users can report on your organization's reports and dashboards. When defining a custom report type, select **Reports** or **Dashboards** from the Primary Object dropdown list on the New Custom Report Type page.

Tips for Administrative Reports

- Users with the Manage Users permission can create a custom user report that lists the details of users' login attempts. The relevant fields—such as Login Date/Time, Source IP Address, and Login Status—are grouped in the Login History section of the Select Columns step. The Client Type field shows whether the user logged in via a web browser or an alternate interface such as Connect for Lotus Notes or a partner portal. You can also see which users have never logged in by setting report criteria: select the Login Date/Time field and the “equals” operator and leave the third value blank.

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")