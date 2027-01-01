---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1702b1deea3f93e5072f97a3415914590ef9dbfdffe47f9961e47b26f6bcd60
title: Create and Share an App from the Customer Lifecycle Analytics Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_analytics_createandshare_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_analytics_createandshare_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b80cd30f028c1a7ba087d2f9f756432c6e7afbde69adde32b68db919502bcb
description: Create an app from the Customer Lifecycle Analytics template, and share it with users in your org.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create and Share an App from the Customer Lifecycle Analytics Template

Create an app from the Customer Lifecycle Analytics template, and share it with users in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

1. Navigate to **Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Customer Lifecycle Analytics**, and then click **Continue**.
4. Take a quick look at the preview page, and click **Continue** to open the configuration wizard.
5. If you want to create an app or use settings from an existing app, make a selection, and click **Continue**.
6. CRM Analytics performs a compatibility check of your org’s data. If it uncovers any issues, you see error messages with instructions for how to address them. Fix the issues, and try app creation again. If it completes successfully, click **Looks good, next**.
7. The next page of the wizard asks you to make three selections.
    1. The first wizard question asks if you’d like to add the pre-configured Einstein Discovery story to the app. To get predictions about the likelihood of survey responses, select **Yes**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note This capability requires a Customer Experience Analytics Plus subscription. Confirm the subscription with your admin.
    2. Next, the wizard asks if you’d like to add customer lifecycle maps to the app. To add customer lifecycle map dashboards to your app, select **Yes**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note To add customer lifecycle maps to your app, you must have the Salesforce Feedback Management license.
    3. Next, select the objects associated with survey invitations you want to add to your app. Based on the objects you select, relevant datasets are automatically created in the app.
8. Click **Looks good, next**.
9. Name your app, and click **Create**.

View the status of the app creation on the next page. The process takes a few minutes. After it’s complete, refresh the page to see your app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note If you see an error saying the Analytics Integration User does not have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

Now that you created the app, share it with users in your organization. You can share it only with users assigned with Customer Experience Analytics Admin or Customer Experience Analytics User permission sets.

If you have a Customer Lifecycle Analytics Base subscription, you can share your app with users assigned with CLA Analytics Base Admin or CLA Analytics Base User permission sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)

Note By default, any user who can access the dataset can view all the records in it. To restrict user access, apply security predicates to datasets. For information on how to apply security predicates, see [Security Predicates for Datasets](https://help.salesforce.com/articleView?id=bi_security_datasets_predicate_considerations.htm&type=5&language=en_US).

1. Open your app if it’s not already open. If you navigated away from Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click ![Share](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/sfm_share_icon.png).
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
5. Click **Add**, then click **Save**.