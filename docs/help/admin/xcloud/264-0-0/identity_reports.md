---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 909e7875128498bf72ec0f82e43c0f5316ab6e284c63427e74df0093fd8bf0ed
title: Monitor Apps with Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identity_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identity_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 232b33aad7c0e7fbfa663203d9448e54aaec8b8242fa43fc6cc4635caeef0aef
description: After you set up connected apps for your Identity users, you can run reports to monitor the usage of connected apps throughout your org.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Monitor Apps with Reports

After you set up connected apps for your Identity users, you can run reports to monitor the usage of connected apps throughout your org.

Salesforce maintains Identity event logs that you can use to create reports and dashboards to provide information about single sign-on and connected app usage.

Follow these steps to set up a report about Identity users. After that, you can create variations of the same report type, or create a dashboard for the report. For more information, see [Build a Dashboard](https://help.salesforce.com/s/articleView?id=analytics.rd_dashboards_build.htm&type=5&language=en_US).

1. From Setup, enter Report Types in the Quick Find box, then select **Report Types**.
2. Click **New Custom Report Type**.
3. Enter the following values.
    1. Primary Object: **Users**
    2. Report Type Label: A unique label, such as Identity Users
    3. Report Type Name: This field automatically uses the label; change it if you want a different name.
    4. Description: Give it a useful description.
    5. Store in Category: Pick a category for this report, such as **Administrative Reports**.
    6. Deployment Status: Keep as **In Development** until you’re ready to deploy this report for other users to see.
4. Click **Next**.
5. Select **Click to relate to another object**.
6. Select **Identity Event Logs (Users)**.
    
    ![Axiom app SAML fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/connapp_report_objects.png)
7. Click **Save**.
8. Create a report based on the Identity Users report type.
    1. From App Launcher, search for Reports.
    2. Click **New Report**.
    3. For Report Types, select **Identity Users**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
        
        Note A new report opens for editing. If you don’t get any results, click **All Time**.
    4. Under Columns, select fields to get Identity information, such as Username, User ID, Identity Used, App: Connected App Name, Timestamp, User Type, and SSO Type. SSO Type uses these codes: 0 = SAML, 1 = OpenID Connect.
    5. Click **Save** and name the report.
    6. Click **Save**, or click **Save and Run Report** to see the results immediately.
9. Create a dashboard based on your report.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_example.png)

Example Here’s a dashboard based on a few identity-related reports.

![Identity Users dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/identity_dashboard.png)