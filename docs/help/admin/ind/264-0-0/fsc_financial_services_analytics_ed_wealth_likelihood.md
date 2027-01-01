---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a11fa0c1ee92332927f088b37e9430654e52c807377eda2b99d5442a11d10194
title: Create and Share the Predict Likelihood to Add Assets for Wealth Management Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_ed_wealth_likelihood.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_wealth_likelihood.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e448f440daaaf925fd3cd1c31e305d98081cc7663fb55b35b44969e3d890a4c1
description: Follow these steps to create and share an app from the Predict Likelihood to Add Assets for Wealth Management Analytics template.
products:
  - Financial Services
release: "264"
---
# Create and Share the Predict Likelihood to Add Assets for Wealth Management Analytics App

Follow these steps to create and share an app from the Predict Likelihood to Add Assets for Wealth Management Analytics template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To create the Predict Likelihood to Add Assets for Wealth Management Analytics app, ensure the dataset meets these requirements.

- At least 400 records are available in the dataset.
- At least 50 records are in the Assets Addition field with true or false values, and there are at least 25 records in each category (True and False).

1. Navigate to **Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Predict Likelihood to Add Assets for Wealth Management Analytics**. Then click **Continue**.
4. Have a quick look at the template preview page, then click **Looks good, next** to open the configuration wizard.
5. If you’ve already created an app, the wizard asks if you want to create a new app or reuse answers from an existing app. Make your selection, and click **Continue**.
6. Select a version of the Analytics for Wealth Management app you want to use to populate your data for this app. If you have not created an Analytics for Wealth Management yet, see [Create and Share the Analytics for Wealth Management App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_wealth.htm&release=264.0.0&type=5 "Follow these steps to create and share an app from the Analytics for Wealth Management template.") and then try app creation again. Select the Analytics for Wealth Management app you want and click **Looks good, next**.
7. CRM Analytics performs a compatibility check of your org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again. If it completes successfully, click **Looks good, next**.
8. The next page of the wizard (labeled _Step 3 of 3_) asks you to make one selection. After you’re done, click **Looks good, next**.
    1. **Enter threshold for AUM Change calculation for Assets addition flag.** Enter a numeric value between 1–10000000 to set the threshold of AUM change for the Einstein Discovery story model. The default value is 10000.
9. Name your app and click **Create**.
10. View the status of app creation on the next page. The process takes a minute or two. Once it’s complete, refresh the page to see your app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You may see an error saying the Analytics Integration User does not have access to selected fields. If so, edit Salesforce field-level security so the Integration User has the required access.

Now that you’ve created the app, share it with users in your organization. You can share it only with users assigned the admin or user permission sets for CRM Analytics for Financial Services.

1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click the Share icon ![The CRM Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/bi_app_share.png)at upper right.
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
5. Click **Add**, then click **Save**.