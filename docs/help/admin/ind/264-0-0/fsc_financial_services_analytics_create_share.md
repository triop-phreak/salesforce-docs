---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7129a089a848237835fce6e3b0e7efa37db818dcc3c2ae5a53b46eaf5b9d7a3f
title: Create and Share CRM Analytics for Financial Services Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_create_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad87ba4526a4e676c0305424fee01655c9aa73c0276c4685172772c6cbf39d63
description: Follow these general steps to create and share the apps included in CRM Analytics for Financial Services. These include Analytics for Wealth Management, Predict Client Churn Risk for Wealth Management Analytics, Predict Likelihood to Add Assets for Wealth Management Analytics, Analytics for Insurance, Analytics for Retail Banking, Wealth Starter Analytics, Analytics for Mortgage, or Consumer Banking Starter Analytics.
products:
  - Financial Services
release: "264"
---
# Create and Share CRM Analytics for Financial Services Apps

Follow these general steps to create and share the apps included in CRM Analytics for Financial Services. These include Analytics for Wealth Management, Predict Client Churn Risk for Wealth Management Analytics, Predict Likelihood to Add Assets for Wealth Management Analytics, Analytics for Insurance, Analytics for Retail Banking, Wealth Starter Analytics, Analytics for Mortgage, or Consumer Banking Starter Analytics.

1. Navigate to **Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select the template for the app you want to create:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The configuration wizard for some CRM Analytics for Financial Services templates let you customize your app by answering one or more questions. See the links below for details.
    
    - **Analytics for Wealth Management**. To create and share this app, see [Create and Share the Analytics for Wealth Management App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_wealth.htm&release=264.0.0&type=5 "Follow these steps to create and share an app from the Analytics for Wealth Management template.").
    - **Predict Client Churn Risk for Wealth Management Analytics**. To create and share this app, see [Create and Share the Predict Client Churn Risk for Wealth Management Analytics App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_wealth_churn.htm&release=264.0.0&type=5 "Follow these steps to create and share an app from the Predict Client Churn Risk for Wealth Management Analytics template.").
    - **Predict Likelihood to Add Assets for Wealth Management Analytics**. To create and share this app, see [Create and Share the Predict Client Churn Risk for Wealth Management Analytics App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_wealth_likelihood.htm&release=264.0.0&type=5 "Follow these steps to create and share an app from the Predict Likelihood to Add Assets for Wealth Management Analytics template.").
    - **Analytics for Insurance**. To create and share this app, see [Create and Share the Analytics for Insurance App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_insurance_app.htm&release=264.0.0&type=5 "Create an app from the Analytics for Insurance template and share it with your users.").
    - **Einstein Discovery for Insurance Analytics**. To create and share this app, see [Create and Share the Einstein Discovery for Insurance Analytics App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_ed_insurance.htm&release=264.0.0&type=5 "Create an app from the Einstein Discovery for Insurance Analytics template and share it with your users.")
    - **Analytics for Retail Banking**
    - **Wealth Starter Analytics**
    - **Analytics for Mortgage**
    - **Consumer Banking Starter Analytics**
    
    Then click **Continue**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Analytics for Wealth Management was called CRM Analytics for Financial Services until the Winter ‘20 Salesforce release.
4. Have a quick look at the template preview page, then click **Continue** to open the configuration wizard.
5. CRM Analytics performs a compatibility check of your org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again If it completes successfully, click **Looks good, next**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important The Analytics for Mortgage and Consumer Banking Starter Analytics templates include a wizard with a single question. It asks if you’d like to enable Salesforce data security settings so app users can view only records they own. It’s recommended that you leave the default answer — **No** — so that all users can view all records. If you’d prefer to limit users to viewing only the data from records they own, select **Yes**.
6. Name your app something you and users can easily remember and click **Create**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note We recommend using the template name—for example, _Wealth Management_—in your app name to make it easier to find.
7. View the status of app creation on the next page. The process takes a minute or two. Once it’s complete, refresh the page to see your app.
    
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

- **[Create and Share the Analytics for Insurance App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_insurance_app.htm&release=264.0.0&type=5)**  
    Create an app from the Analytics for Insurance template and share it with your users.
- **[Create and Share the Policy Renewal Prediction App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_policy_renewal_prediction_app.htm&release=264.0.0&type=5)**  
    Perform these steps to create and share an app using the Policy Renewal Prediction template.
- **[Create and Share the FSC Insurance Analytics Fast Start App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_fast_start_app.htm&release=264.0.0&type=5)**  
    Create an app from the FSC Insurance Analytics Fast Start template and then share the app with your users.
- **[Create and Share the Einstein Discovery for Insurance Analytics App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_ed_insurance.htm&release=264.0.0&type=5)**  
    Create an app from the Einstein Discovery for Insurance Analytics template and share it with your users.
- **[Create and Share the Insurance Claims and Policy Analytics App](https://help.salesforce.com/s/articleView?id=ind.fsc_analytics_insurance_claims_policy_management_app.htm&release=264.0.0&type=5)**  
    Create an app from the Insurance Claims and Policy Analytics template and share it with your users.
- **[Create and Share the Analytics for Wealth Management App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_wealth.htm&release=264.0.0&type=5)**  
    Follow these steps to create and share an app from the Analytics for Wealth Management template.
- **[Create and Share the Predict Client Churn Risk for Wealth Management Analytics App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_wealth_churn.htm&release=264.0.0&type=5)**  
    Follow these steps to create and share an app from the Predict Client Churn Risk for Wealth Management Analytics template.
- **[Create and Share the Predict Likelihood to Add Assets for Wealth Management Analytics App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_ed_wealth_likelihood.htm&release=264.0.0&type=5)**  
    Follow these steps to create and share an app from the Predict Likelihood to Add Assets for Wealth Management Analytics template.

#### See Also

- [Set Field-Level Security to Enable Creation of CRM Analytics for Financial Services Apps](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_field_level_security.htm&language=en_US)