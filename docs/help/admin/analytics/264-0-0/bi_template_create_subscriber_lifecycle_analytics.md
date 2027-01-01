---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97792a1bc358421934f075bc358647f9092be8054bc2c2017452b876d1026e26
title: Create and Share Analytics for Subscriber Lifecycle Management App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_create_subscriber_lifecycle_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_create_subscriber_lifecycle_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ac988c0514f50522bb4d87edcc91e43375727725b4bae0216ca80e39f5b2a16
description: Create an app from the Analytics for Subscriber Lifecycle Management template and then share the app with your users.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Create and Share Analytics for Subscriber Lifecycle Management App

Create an app from the Analytics for Subscriber Lifecycle Management template and then share the app with your users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Media Cloud is enabled</td></tr></tbody></table>

1. To create the app, go to CRM Analytics Studio.
2. Click **Create**.
3. Select **App** | **Create App from Template**, and then open the template picker.
4. Select **Analytics for Subscriber Lifecycle Management**, and then click **Continue**.
5. Review the app preview page.
6. To open the configuration setup flow, click **Continue**.
7. If you're asked whether to base your app on an existing app or to create an app, select **Create a brand new app**, and then click **Continue**.
    
    The Analytics for Subscriber Lifecycle Management app runs a compatibility check against your instance to ensure that the app contains the data required to successfully create the app’s datasets and dashboards.
8. Perform an action:
    
    - If the instance's compatibility check fails, perform the instructions in the error message to add the required data, and then create the app again.
    - If the instance's compatibility check succeeds, click **Looks good, next**.
9. Enter a name for your app, and then click **Create**.
    
    A status bar shows the app-creation status. The process takes a minute or two.
10. After the process is completed, to see your app, refresh the page.
    
    If you see an error message that the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).
11. To share the app with your users, in CRM Analytics Studio, open your app.
    
    You can share the app only with users who have the relevant admin or user permission set.
12. On the Give Access tab of the share window, under Invite others, add the names of users that you want to share the app with.
13. For every user that you add, select the level of access: Viewer, Editor, or Manager.
14. Save your changes.