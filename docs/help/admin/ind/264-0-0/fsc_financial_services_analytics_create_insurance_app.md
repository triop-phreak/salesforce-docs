---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28ba38339516ef0a98a420214a6ab1184b87a0a64af7ae6fb8b95a9c48d8eed3
title: Create and Share the Analytics for Insurance App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_create_insurance_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_insurance_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4e8d2464c9bd13d5547aca81872866b2b5280f99308be036720f396c16669cf
description: Create an app from the Analytics for Insurance template and share it with your users.
products:
  - Financial Services
release: "264"
---
# Create and Share the Analytics for Insurance App

Create an app from the Analytics for Insurance template and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> for Insurance enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155817e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155817e66 ">To create the Analytics for Insurance app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155817e66 ">CRM Analytics Plus Admin and FSC Analytics Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Before you create the app, make sure that person accounts are enabled in your org. If they’re not enabled, direct your admin to [Configure Person Accounts in Financial Services Cloud](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_enable_person_acct.htm).

1. Navigate to **CRM Analytics Studio**.
2. Click **Create**, then select **App**.
3. Select **Analytics for Insurance**, then click **Continue**.
4. Take a quick look at the preview page, then click **Continue** to open the configuration wizard.
5. To create an app or use settings from an existing app, make a selection, and click **Continue**.
6. CRM Analytics performs a compatibility check of your Salesforce org’s data. If it uncovers any issues, you see error messages with instructions about how to address them. Fix the issues and try app creation again. If it completes the check successfully, click **Looks good, next**.
7. The next page of the wizard asks you to make three selections.
    1. The first wizard question asks how you want CRM Analytics to store data in app datasets. To capture all data from the Insurance Policy object one time each week, select **Snapshot**. The snapshot option results in better performance but consumes more data storage space. It also shows data starting from the weekly snapshot date and not from policy effective dates. To capture only changes made to the Insurance Policy object, select **Incremental**. The incremental option results in optimal use of data storage space, and dashboards show data starting from the policy effective date. But overall performance can be slower.
    2. Next, the wizard asks you to select a security predicate to apply to the data. To make data visible to a user based on their hierarchical role and the policies they sold, select **User Role Hierarchy**. To let a user view data that belongs to users below them in the hierarchy and the policies they sold, select **User Manager Hierarchy**. To make all data visible to anyone viewing the app, select **None**.
    3. The next wizard question asks if you want to include lead history data in your dashboards. To include it, you must enable field history tracking for the following Lead object fields: Lead Status, Name, Lead Owner, Lead Source, and Product Interest.
8. The next page of the wizard asks you to make these selections.
    1. The first wizard question asks if you want to include household data in your app. To include household data in your app, select **Yes**.
    2. Next, the wizard asks if you want to calculate loss ratio based on financial account transactions instead of policy claims. To see insights based on loss ratio, select **Yes**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note If there’s no data in the Financial Account Transaction object, you see insights based on Claims to Gross Written Premium (GWP) instead of Loss Ratio in your dashboards.
    3. Next, the wizard asks if you want to filter activities by date. To see data of tasks and events that occurred on or after a particular date, select **Yes**. To see data of all tasks and events, select **No**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note If you’re not filtering activities by date, skip to Step 9.
    4. Next, select the date for filtering activities.
9. Click **Looks good, next**.
10. Name your app, then click **Create**.

View the status of the app creation on the next page. The process takes a minute or two. After it’s complete, refresh the page to see your app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you see an error message that the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) .

Share the app with your users. You can share it only with users assigned the admin or user permission sets for CRM Analytics for Financial Services.

1. Open your app if it’s not already open. If you’ve navigated away from CRM Analytics Studio, go back to it, select **All Items**, find your app, and click it.
2. Click the Share icon ![The CRM Analytics Studio share app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/bi_app_share.png)at upper right.
3. In the next screen, use the search field under **Invite others:** to find other users in your org.
4. Select whether you want to make the selected user a Viewer, Editor, or Manager of the app.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important Users with the “Use Analytics Templated Apps” permission and Editor or Manager access to the app can create, edit, and delete assets in the app.
5. Click **Add**, then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note You can delete customers’ data from the Analytics for Insurance app by deleting records from the trending and snapshot datasets. See [Delete Records from Analytics for Insurance Datasets](https://help.salesforce.com/s/articleView?id=ind.fsc_analytics_insurance_delete_records.htm&language=en_US).