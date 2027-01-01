---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93c64e8bec81b0428bd020c52640d3056ccfe29989648939850fbfd630ddd020
title: Select Who Can Use Sales Cloud Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_select_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_select_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 819dd87593380df9ec12397215e318eff6ec1f4b157b8b193a3c6af50ad21e03
description: The Sales Cloud Einstein Included and Sales Cloud Included Bundle standard permission sets include the permissions for Sales Cloud Einstein features. The permission sets also include some CRM Analytics features, such as dashboards and the ability to analyze your report data using Einstein Discovery for Reports. Assign a permission set to users.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Select Who Can Use Sales Cloud Einstein

The Sales Cloud Einstein Included and Sales Cloud Included Bundle standard permission sets include the permissions for Sales Cloud Einstein features. The permission sets also include some CRM Analytics features, such as dashboards and the ability to analyze your report data using Einstein Discovery for Reports. Assign a permission set to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4771e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4771e47 ">To create permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4771e47 ">Manage Profiles and Permission Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4771e47 ">To assign permission sets:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4771e47 ">Assign Permission Sets</td>
          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find. Then, select **Permission Sets**.
2. Click the permission set you want to assign.
    
    In Performance and Unlimited editions, assign the Sales Cloud Einstein Included or Sales Cloud Included Bundle to users.
    
    To access Sales Cloud Einstein using Performance or Unlimited editions, users must also have the [Salesforce standard user license](https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&type=5&language=en_US).
    
    If you have users who accessed Sales Cloud Einstein through the Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license before Summer ’22, we recommend that you assign those users to the Sales Cloud Einstein Included or Sales Cloud Included permission set, or a custom permission set that includes the Sales Cloud Einstein permission. To make these assignments, assign the new permission set to your users before removing the old permission set. Beginning in Summer ‘22, you can’t add users to the old Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence permission sets.
    
    In Enterprise Edition, assign the Sales Cloud Einstein permission set to users.
3. To assign the permission set to users, click **Manage Assignments**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_note.png)

Note

- The standard Sales Cloud Einstein Included and Sales Cloud Included Bundle permission sets include the permissions for most Sales Cloud Einstein features, plus access to dashboards. Account Insights and Opportunity Insights aren’t included with Sales Cloud Einstein in Unlimited and Performance editions. Most permissions are enabled by default. To modify a permission set, clone it and edit the app permissions.
- The standard Sales Cloud Einstein Included, Sales Cloud Einstein Included Bundle, and Sales Cloud Einstein permission sets include the CRM Analytics permission Can Run Einstein Discovery for Reports. After Can Run Einstein Discovery for Reports is assigned, you must [enable CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.ri_admin_setup.htm&type=5&language=en_US). Then users then get access to the Analyze button on reports, which lets users run statistical analysis on their report data.
- The View Opportunity Scoring Model Factors permission, which lets users see the factors that are used to build opportunity scoring models, isn’t enabled by default. Clone the Sales Cloud Einstein Included or Sales Cloud Included Bundle permission set. Then, enable the View Opportunity Scoring Model Factors permission and assign the permission set to users. Users who can view model factors can sometimes see the object data and object-related data used to build the models, regardless of their sharing settings.
- The Sales Analytics app also comes with Sales Cloud Einstein but isn’t included in the Sales Cloud Einstein Included or Sales Cloud Included Bundle permission set. You must [set up permissions for the Sales Analytics App](https://help.salesforce.com/articleView?id=bi_help_setup_sales_wave_permissions.htm&language=en_US) separately.
- If you used Sales Cloud Einstein before Spring ’18, you created a permission set with the Sales Cloud Einstein permission set license. New permissions were added to the permission set license in later releases. Make sure the permissions for all the Einstein features that you want to use, including analytics, are enabled in your permission set license.

#### See Also

- [Set Up Permissions for the Sales Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_sales_wave_permissions.htm&type=5&language=en_US)
- [Set Up Sales Cloud Einstein](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup.htm&release=264.0.0&type=5 "Use the Sales Cloud Einstein Setup Assistant to get the targeted guidance you need for setting up the Sales Cloud Einstein features you want.")