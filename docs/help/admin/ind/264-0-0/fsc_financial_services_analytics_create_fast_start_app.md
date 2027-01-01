---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa04de510c54c96668e0f38ccc3d7d0eaca238b664ddb0c2f0aae27d82b4ad90
title: Create and Share the FSC Insurance Analytics Fast Start App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_create_fast_start_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_create_fast_start_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d974690faab2b8f2c4a320539f8ab4d9bfa0958e8b7f8e14c50eda42e704ba88
description: Create an app from the FSC Insurance Analytics Fast Start template and then share the app with your users.
products:
  - Financial Services
release: "264"
---
# Create and Share the FSC Insurance Analytics Fast Start App

Create an app from the FSC Insurance Analytics Fast Start template and then share the app with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> for Insurance enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To create FSC Insurance Analytics Fast Start, you don’t need additional data settings. FSC Insurance Analytics Fast Start app template is automatically installed in Salesforce instances via managed packages. For more information, see [Auto-Installed Apps](https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_apps.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119842e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119842e73 ">To create the FSC Insurance Analytics Fast Start app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119842e73 ">CRM Analytics Plus Admin and FSC Analytics Admin</td>

          </tr>
        </tbody>
      </table>

Before you create the app, make sure that person accounts are enabled in Salesforce. If not enabled, get your admin to [Configure Person Accounts in Financial Services Cloud](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_enable_person_acct.htm).

1. To create the app, go to **CRM Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **FSC Insurance Analytics Fast Start**, and then click **Continue**.
4. Review the preview page, and then, to open the configuration setup flow, click **Continue**.
5. Choose whether to create an app or use settings from an existing app, and then click **Continue**.
    
    CRM Analytics performs a compatibility check of your instance's data.
6. Perform an action:
    
    - If the instance's compatibility check fails, perform the instructions in the error message to fix the issues, and then create the app again.
    - If the instance's compatibility check succeeds, click **Looks good, next**.
7. Select a security level for the data.
    
    - To make the data visible to a user based on the user's hierarchical role and the policies that the user sold, select **User Role Hierarchy**.
    - To let a user view the data that belongs to users below them in the hierarchy and the policies the user sold, select **User Manager Hierarchy**.
    - To make all data visible to anyone viewing the app, select **None**.
8. Click **Looks good, next**.
9. Enter a name for your app, and then click **Create**.
    
    You can see the status of the app creation on the next page. The process takes a minute or two.
10. After the process is completed, to see your app, refresh the page.
    
    If you see an error message that the Analytics Integration User doesn’t have access to selected fields, edit [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&language=en_US).
11. To share the app with your users, in CRM Analytics Studio, open your app.
    
    You can share the app only with users who have the relevant admin or user permission set.
12. Click the Share icon.
13. To find other users in your instance, search under Invite others: by using the search field.
14. Select a role for the selected user: Viewer, Editor, or Manager.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note Users with the Use Analytics Templated Apps permissions and the Editor or Manager access can create, edit, and delete assets in the app.
15. Click **Add**, and then save your changes.