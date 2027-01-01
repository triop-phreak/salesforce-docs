---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68e9d93b939036aa6817520441efd9cf5e0142a273073074db9af923f1c4ecd2
title: Create and Share Analytics for Consumer Goods - Advanced Data Model App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_analytics_advanced_data_model_create_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_analytics_advanced_data_model_create_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4ab65f2114e2c11d0296e6264893dc4ed7b8ad8695bfd18120687b6989e816c
description: Create an app from the Analytics for Consumer Goods - Advanced Data Model template and then share the app with your users.
products:
  - Consumer Goods
release: "264"
---
# Create and Share Analytics for Consumer Goods - Advanced Data Model App

Create an app from the Analytics for Consumer Goods - Advanced Data Model template and then share the app with your users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

1. Navigate to CRM Analytics Studio.
2. Click **Create**.
3. Select **App** | **Create App from Template**, and then open the template picker.
4. Select **Analytics for Consumer Goods - Advanced Data Model,** template and then click **Continue**.
5. Review the app preview page.
6. To open the configuration wizard, click **Continue**.
7. If you're asked whether to base your app on an existing app or to create an app, select **Create a brand new app**, and then click **Continue**.
    
    The Analytics for Consumer Goods - Advanced Data Model app runs a compatibility check against your org to ensure that the app contains the data required to successfully create the app’s datasets and dashboards.
8. If the org's compatibility check fails, follow the instructions in the error message to add the required data, and then create the app again.
9. If the org's compatibility check succeeds, click **Looks good, next**.
10. Name your app, and then click **Create**.
    
    A status bar shows the app-creation status. The process takes a minute or two.
11. After the process is completed, to see your app, refresh the page.
    
    If you see an error saying the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).
12. Share the app with your users.
    
    You can share the app only with users who have the relevant admin or user permission sets.
13. In CRM Analytics Studio, open your app
14. On the Give Access tab of the share window, under Invite others, add the names of users in your org.
15. For every user you add, select their level of access: Viewer, Editor, or Manager.
16. Save your changes.