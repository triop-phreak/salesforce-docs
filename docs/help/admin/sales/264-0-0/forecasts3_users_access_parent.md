---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54c4668a3ed0efeffb4b4e06d5b52c69a3106fc1b8ed4cf45bd972be1ae70d17
title: Give Users Access to Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_users_access_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_users_access_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bc41c99e8294d27247fb337669225dd39cc8fc4b1cb720b3602d80bbbee2648
description: Give all users who review and interact with forecasts user permission to access the forecast features and access to the Forecasts tab.
products:
  - Sales Cloud
release: "264"
---
# Give Users Access to Forecasts

Give all users who review and interact with forecasts user permission to access the forecast features and access to the Forecasts tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2517e77">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2517e77 ">To enable forecasts users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2517e77 ">
                <p>Manage Users</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2517e77 ">To add a tab to an app: </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2517e77 ">Customize Application</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2517e77 ">To manage user profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2517e77 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

## Assign the Allow Forecasting Permission to Forecast Users

By assigning permission to individual users, you retain granular control over access even if multiple groups use the same profile. For example, if you have an Accounts Payable clerk and a sales manager assigned to the Standard User profile, you probably want to give forecasting ability to the sales manager but not to the clerk.

Assigning users to a role in the forecast hierarchy also assigns the Allow Forecasting permission. You can assign the permission to individual users via their user record.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. For each user that you want to enable, click **Edit**.
3. Under General Information, select **Allow Forecasting**.
4. Save your changes.

Enabled users are listed in your forecast hierarchy. When you configure your role-based forecast hierarchy, you can enable more users or disable users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Users need the View Roles and Role Hierarchy permission to access role-based forecasts in Lightning Experience. This permission is assigned to all forecast users by default. The View Roles and Role Hierarchy permission is enabled for all Standard user types (full CRM license with user type S) and standard and custom profiles. You can also enable the permission for Power Customer Success (type C) and Power Portal User (type P) users. In addition, enabling the following user permissions automatically enables View Roles and Role Hierarchy.

- View Setup and Configuration
- View All Forecasts
- Override Forecasts
- Delegated External Portal User

## Add a Forecasts Tab

Ensure that each user who has permission to use forecasts also has access to the Forecasts tab, which contains the forecast details.

1. To add the Forecasts Tab to a Lightning App, from Setup, in Lightning Experience, in the Quick Find box, enter App Manager, select **App Manager**, and then click the **Edit** quick action for your Lightning app. Then click **Navigation Items**.
    
    In Salesforce Classic, click **+** and then **Customize My Tabs**.
2. Move Forecasts from the Available column to the Selected column.
3. Save your changes.

You can also add the Forecasts tab by setting it to Default On in each user profile.

#### See Also

- [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US)
- [View and Edit Tab Settings in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&type=5&language=en_US)
- [View Other Users’ Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_hierarchy_overview.htm&release=264.0.0&type=5 "Your position in the forecast hierarchy determines whose forecasts you can see. By default you see your forecast, which is made up of the reps and other forecast managers below you in the hierarchy. You can select other users below you in the hierarchy to view their forecasts. You cannot select people above you in the hierarchy.")