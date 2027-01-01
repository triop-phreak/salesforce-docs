---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 007f33a6b72dfffa05116ed296bdb7ee4f509b50786e2077520e22b11ab48179
title: Create and Share the Einstein Discovery for Insurance Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_create_ed_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_ed_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abbaa876336f4badc62ff6374a2ce97bb03aa15f85d2582653b219526c9f3855
description: Create an app from the Einstein Discovery for Insurance Analytics template and share it with your users.
products:
  - Financial Services
release: "264"
---
# Create and Share the Einstein Discovery for Insurance Analytics App

Create an app from the Einstein Discovery for Insurance Analytics template and share it with your users.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important You can create the Einstein Discovery for Insurance Analytics App only if the Financial Services Cloud managed package is installed in your Salesforce org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note \\To successfully create the Einstein Discovery for Insurance Analytics app, make sure that the Insurance Policy object meets these requirements.

- At least 25 records with a renewal date in the past, and either the Date Renewed field or the Previous Renewal Date field contains a value.
- At least 25 records with a renewal date in the past, and both Date Renewed and Previous Renewal Date fields are empty.

1. Navigate to CRM Analytics Studio.
2. Click **Create**, then select **App**.
3. Select **Einstein Discovery for Insurance Analytics**, then click **Continue**.
4. Take a quick look at the preview page, then click **Continue** to open the configuration wizard.
5. CRM Analytics performs a compatibility check of your Salesforce org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again. If it completes successfully, click **Looks good, next**.
6. Select the fields that you want to add to your app. Select at least two fields with data that can improve the predictions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Fields such as Age Group, State, or Gender can introduce bias into the analysis. We don’t recommend selecting them.
7. Click **Looks good, next**.
8. Name your app, then click **Create**.
    
    View the status of the app creation on the next screen. The process takes a minute or two. After it’s complete, refresh the page to see your app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you see an error that the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

Share the app with your users. You can share it only with users assigned the admin or user permission sets for CRM Analytics for Financial Services.

1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click the Share icon ![The CRM Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/bi_app_share.png)at upper right.
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
5. Click **Add**, then click **Save**.

- **[Apply Security Predicates to Your Datasets](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_apply_predicates.htm&release=264.0.0&type=5)**  
    If you want to restrict users’ access to data based on their hierarchical role or Manager Id, apply security predicates to the relevant datasets.
- **[Retrain Your Predictive Model](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_retrain_model.htm&release=264.0.0&type=5)**  
    To retrain a predictive scoring model, update and run the dataflow, refresh the story, and deploy the model.