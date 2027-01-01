---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d840af6ffa3285beace6c3765f0c9cede7237c19c9be4e8ab2e687d485a7f24
title: Create and Share the Insurance Claims and Policy Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_analytics_insurance_claims_policy_management_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_analytics_insurance_claims_policy_management_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e72abfdfc5d15a6a31ff0fdf8b2378f99cc2e3d8d17cf561610d42e41a77379e
description: Create an app from the Insurance Claims and Policy Analytics template and share it with your users.
products:
  - Financial Services
release: "264"
---
# Create and Share the Insurance Claims and Policy Analytics App

Create an app from the Insurance Claims and Policy Analytics template and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions that have <span>Financial Services Cloud</span> for Insurance enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d280776e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d280776e66 ">To create the Insurance Claims and Policy Analytics app</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d280776e66 ">CRM Analytics Plus Admin and FSC Analytics Admin</td>

          </tr>
        </tbody>
      </table>

1. In CRM Analytics Studio, click **Create** and then select **App**.
2. Select the **Insurance Claims and Policy Analytics** template, and then click **Continue**.
3. Review the preview page, and then click **Continue**.
4. To create an app or use settings from an existing app, make a selection, and click **Continue**.
    
    Analytics runs a compatibility check of the data in your Salesforce org.
5. If the compatibility check uncovers any issues, follow the instructions in the error message to resolve them. Then, try to create the app again. When the compatibility check completes successfully, click **Looks good, next**.
6. Select the type of data that you want to include in your app:
    
    - To add claims management data, select **Claims Management**.
    - To add policy administration data, select **Policy Administration**.
7. Select the security predicate that you’d like to apply to your app:
    
    - To make data visible to a user based on their hierarchical role, select **User Role Hierarchy**.
    - To let a user view data that belongs to users below them in the hierarchy, select **User Manager Hierarchy**.
    - To make all data visible to anyone viewing the app, select **None**.
8. Select a currency for your app. By default, your Salesforce org’s currency is selected.
9. Click **Looks good, next**.
10. Name your app, then click **Create**.
    
    The process takes a few minutes. When it completes, refresh the page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note If you see an error saying the Analytics Integration User doesn’t have access to selected fields, update the field-level security for the app. See [Set Field-Level Security to Enable Creation of CRM Analytics for Financial Services Apps](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_field_level_security.htm&release=264.0.0&type=5 "Before creating Analytics for Wealth Management, Analytics for Insurance, Consumer Banking Starter Analytics, or Wealth Starter Analytics, make sure the Analytics Integration User has access to all fields used in the app."). For more information about FLS, see [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) in Salesforce Help.

Now, share the app with your users. You can share it only with users who are assigned the admin or user permission sets for CRM Analytics for Financial Services.

1. In CRM Analytics Studio, open your app and click ![share](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/analytics/analytics_share_icon.png).
2. On the Give Access tab of the share window, under Invite others, add the names of users in your org.
3. For every user you add, select their level of access: Viewer, Editor, or Manager.
4. Save your changes.