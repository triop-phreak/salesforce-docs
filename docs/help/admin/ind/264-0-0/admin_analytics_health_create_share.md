---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1605b00ceeca5b045c282007d5944ac28c64252104490672693f44074f6b6a59
title: Create and Share an App from the Analytics for Healthcare Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_analytics_health_create_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_analytics_health_create_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba53a2f4e382e831eca08e475cc11d94d6af2d278b8ce294aa9f1027991bcac5
description: The Analytics for Healthcare template makes it easy to create the analytics app you need and share it with your users.
products:
  - Health
release: "264"
---
# Create and Share an App from the Analytics for Healthcare Template

The Analytics for Healthcare template makes it easy to create the analytics app you need and share it with your users.

1. From the App Launcher, go to **Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Analytics for Healthcare**, then click **Continue**.
4. Have a brief look at the app preview page, then click **Continue**.
5. If the wizard asks if you want to create an app or use settings from an existing app, make a selection, and click **Continue**.
    
    CRM Analytics checks your Salesforce org’s data for compatibility. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again. If the check completes successfully, make a selection and click **Continue**.
6. Choose between using preselected standard settings or custom settings to set up your app.
    - To set up app quickly based on standard settings determined by the org compatibility check, select **Basic** and click **Looks good, next**.
    - To select custom settings to reflect the use cases you and others on your team want to view data for, select **Custom** and click **Looks good, next**.
        
        The wizard asks you to choose Salesforce objects to add to Analytics for Healthcare. Any objects that aren’t available in your org are dimmed.
        
        - **Care Plan Analytics:** When selected, the app includes dashboards for Care Plan insights.
        - **Utilization Analytics:** When selected, the app includes dashboards for Care Request insights.
        - **Referral Analytics:** When selected, the app includes dashboards for Patient Referral insights.
        - **Patient Insights:** When selected, the app includes dashboards for Patient Population insights.
        - **Visit Analytics:** When selected, the app includes dashboards for upcoming Surgical Visits insights.
        
        Click **Looks good, next**.
7. Add person accounts and any other record types you're using in your org. Select one or more record types, then click **Looks good, next**.
8. Give your app a name that you and users in your org can easily remember, and click **Create**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note We recommend using _Analytics for Healthcare_ in your app name to make it easier to find.
9. View the status of app creation on the next page.
    
    The process takes a minute or two. After it’s complete, refresh your browser to see your app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you see an error saying the Analytics Integration User doesn’t have access to selected fields, see the previous topic to give the Integration User the required access.
10. Now that you've created the app, share it with users in your organization.
    
    You can share it with any user who has the Healthcare Analytics admin or user permission sets.
    
    1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
    2. Click the Share icon ![The CRM Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/bi_app_share.png) at upper right.
    3. In the next screen, use the search field under **Invite others:** to find other users in your org.
    4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
        
        Important Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
    5. Click **Add**, then click **Save**.