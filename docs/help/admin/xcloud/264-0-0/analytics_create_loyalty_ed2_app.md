---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1eb2c468256e5b2e54383709881d682095f78703f6afb724ea2562ad8667f8d5
title: Create an App from the Predictions for Promotion Revenue Template (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_create_loyalty_ed2_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_create_loyalty_ed2_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d320589b0152e18a24a4904ea10eeb898ee97eb9ca9689d5edf67cd841738c17
description: Create an app from the Predictions for Promotion Revenue template and share it with your users.
products:
  - Loyalty Management
release: "264"
---
# Create an App from the Predictions for Promotion Revenue Template (Beta)

Create an app from the Predictions for Promotion Revenue template and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note This feature is a Beta Service. Customers can opt to try this Beta Service at their sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To create the Predictions for Promotion Revenue app, ensure that at least 400 records are available in the Promotion Revenue field in the Promotion\_Members\_tp dataset.

1. Navigate to **CRM Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Predictions for Promotion Revenue**, then click **Continue**.
4. Take a quick look at the preview page, then click **Continue**.
5. Einstein Discovery performs a compatibility check of your Salesforce org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again. If it completes the check successfully, click **Looks good, next.**
6. The next page of the wizard asks you to make two selections.
    1. Select the dataset that has the details of members targeted for promotions.
    2. Select the dataset that has the members’ hobby and segment data.
7. The next page of the wizard asks you to make three selections.
    1. Select the program for getting predictions.
    2. Select the non-qualifying currency for predictions.
    3. Select the period for Einstein Discovery to aggregate data and train the predictive model.
8. Select the fields that you want to add to your app. Select at least two fields with data that can improve the predictions.
9. Click **Looks good, next**.
10. Name your app, then click **Create**.
    
    View the status of the app creation on the next screen. The process takes a minute or two. After it’s complete, refresh the page to see your app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note If you see an error saying the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) .

Share the app with your users. You can share it only with users assigned the admin or user permission sets for Analytics for Loyalty.

- To open your app from Analytics Studio, select **All Items**, and then find and select your app.
- Click ![share](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/share_icon.png).
- Select **Invite others:** and then enter usernames to find users in your org.
- To define the selected user’s access, select **Viewer**, **Editor**, or **Manager**.
- Click **Add**, then save your changes.