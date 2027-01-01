---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3189bb1a65220cf569d9debbdfbb84d2c5f8380073e1b185ed3b909f5b0d145
title: Create and Share an App from the Analytics for Loyalty Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_create_share_loyalty_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_create_share_loyalty_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65c5889e5631678575e01d870be7e68fdd44fdbb65a2bc5003863db66235992b
description: Create an app from the Analytics for Loyalty template and share it with your users.
products:
  - Loyalty Management
release: "264"
---
# Create and Share an App from the Analytics for Loyalty Template

Create an app from the Analytics for Loyalty template and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. Navigate to **CRM Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Analytics for Loyalty**, then click **Continue**.
4. Take a quick look at the preview page, then click **Continue** to open the configuration wizard.
5. To create an app or use settings from an existing app, make a selection, and click **Continue**.
6. Analytics performs a compatibility check of your Salesforce org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again. If it completes the check successfully, click **Looks good, next.**
7. The next page of the wizard asks you to make two selections.
    1. The first wizard question asks if you want to see tier history data in your dashboards. To see it, enable field history tracking for the Loyalty Tier and the Reason for Change fields in the Loyalty Member Tier object.
    2. The second question asks if you want your program managers to also see the Member Services data. To let program managers access loyalty programs and member services data, select **Yes**. To let your program managers access only loyalty program data, select **No**.
8. Click **Looks good, next**.
9. Name your app, then click **Create**.
    
    View the status of the app creation on the next screen. The process takes a minute or two. After it’s complete, refresh the page to see your app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note If you see an error saying the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

Share the app with your users. You can share it only with users assigned the admin or user permission sets for Analytics for Loyalty.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If you have only the Loyalty Analytics Base subscription, you can share your app only with users assigned the CLAAnalytics Base Admin or CLAAnalytics Base User permission sets.

- Open your app if it’s not already open. If you navigated away from CRM Studio, go back to it, select **All Items**, find your app, and click it.
- Click ![share](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/share_icon.png).
- In the next screen, select **Invite others:** and then enter names to find users in your org.
- To define the selected user’s access, select **Viewer**, **Editor**, or **Manager**.
- Click **Add**, then save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note You can delete customers’ data from the Analytics for Loyalty app by deleting records from the trending dataset. See [Delete Records from Trending Datasets](https://help.salesforce.com/s/articleView?id=xcloud.analytics_delete_records_from_datasets.htm&type=5&language=en_US).