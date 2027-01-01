---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cd77af47dfdf68edf70badc9a3633419a635731c809fa7ffa94cfab2ce46f5d
title: Create and Share the Predict Client Churn Risk for Wealth Management Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_ed_wealth_churn.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_wealth_churn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85df97c314ff64f1c31321b52962773fd93796038a56c91b2b058d005d5f9c6c
description: Follow these steps to create and share an app from the Predict Client Churn Risk for Wealth Management Analytics template.
products:
  - Financial Services
release: "264"
---
# Create and Share the Predict Client Churn Risk for Wealth Management Analytics App

Follow these steps to create and share an app from the Predict Client Churn Risk for Wealth Management Analytics template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To create the Predict Client Churn Risk for Wealth Management Analytics app, ensure the dataset meets these requirements.

- At least 400 records are available in the dataset.
- At least 50 records are in the "Is\_churn" field, with true or false values, and there are at least 25 records in each category (True and False).

1. Navigate to **Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Predict Client Churn Risk for Wealth Management Analytics**. Then click **Continue**.
4. Have a quick look at the template preview page, then click **Looks good, next** to open the configuration wizard.
5. If you’ve already created an app, the wizard asks if you want to create a new app or reuse answers from an existing app. Make your selection, and click **Continue**.
6. CRM Analytics performs a compatibility check of your org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again. If it completes successfully, click **Looks good, next**.
7. The next page of the wizard (labeled _Step 2 of 2_) asks you to make three selections. After you’re done, click **Looks good, next**.
    1. **Choose the record types used to determine household accounts as well as person or individual accounts.** Your app datasets and dashboard include only accounts with the record types you select. CRM Analytics recommends record types to use. Add others or take away types you don’t want to use.
    2. **Choose the record types of financial accounts to include.** Your app datasets and dashboard include only financial accounts with the record types you select. Analytics recommends record types to use. Add others or take away types you don’t want to use.
    3. **Would you like to include financial account transactions in the app?** If you select **Yes**, CRM Analytics adds financial account transactions in the dataset and as part of the Einstein Discovery story. You must have already uploaded financial account transaction data from an external source to be used by Einstein Discovery. If you select **No**, financial account transactions aren’t used.
8. Name your app and click **Create**.
9. View the status of app creation on the next page. The process takes a minute or two. Once it’s complete, refresh the page to see your app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You may see an error saying the Analytics Integration User does not have access to fields. If so, edit Salesforce field-level security so the Integration User has the required access.

Now that you’ve created the app, share it with users in your organization. You can share it only with users assigned the admin or user permission sets for CRM Analytics for Financial Services.

1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click the Share icon ![The CRM Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/bi_app_share.png)at upper right.
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
5. Click **Add**, then click **Save**.