---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9df8deffabf0d74cff82b2d6c244ef39a1c5da5582de9c37d82a5072e06cd1c4
title: Customize Your Account in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_setup_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_setup_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e5a9c5334b2fc38227aa5f9e875779158a5d56547ce73ea6ea0eba064ba7e3e
description: After an account is created for you, you can now customize it with your logo and specify access settings.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Customize Your Account in Marketing Cloud Intelligence

After an account is created for you, you can now customize it with your logo and specify access settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d41391e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d41391e38 ">To edit account settings </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41391e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

Some fields are disabled as they are defined according to your license. For any questions, reach out to your Marketing Cloud Intelligence representative.

1. On the right side of the navigation bar, click the dropdown arrow and select the **Account Settings** gear icon.
2. Under **General**, enter the following information:
    
    - Change your account name.
    - Select your country.
    - Upload a logo.
3. Under Settings, enter the following information:
    
    - Select your culture. This affects how numbers appear in the system.
    - Select a currency. This is only available if you are a System Admin.
    - **Admins manage user access by default** - To allow admins to edit user settings, select.
    - **User Password Expiration Days** - Set the number of last saved passwords, meaning a new password can’t match the last number of passwords that were used.
    - **Show Notifications To** - Assign which user roles receive notifications.
    - **Default Data Source Authentication Settings** - Specify whether the data source is public or private to determine the sharing level a new data source receives when added to the workspace.
    - **Access Marketing Cloud Intelligence Marketplace** - Select which minimum user role can access the Marketing Cloud Intelligence Marketplace.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
        
        Note Viewers can’t install apps. They can only view them.
    - **Access Workspace Installed Apps** - Select which user role can access workspace-installed apps.
    - **Require Multi-Factor Authentication** - if you want all account users to use multifactor authentication.
    - **Hide Account Analytics User Level Data** - to hide the user activity section and any user-specific tracking data within account analytics.
    - **Session Timeout** \- Define the number of minutes of inactivity after which the user is logged out.
    - **Timezone** - Select your time zone.
    - **Upload Fonts** - Upload any TFF font file to your account and then use it in your dashboards.
4. Under **Premium Modules**, enter the following information:
    
    - **Viewers can Edit Page Date Ranges** - to allow viewers the ability to edit page date ranges.
    - **Remove Account/Workspace Notion from Reports** - to remove the name of the account or workspace from reports.
    - Change the icon used for custom widgets.
5. Configure and enable the help menu links in the platform. The help menu appears at the top right of the navigation bar. Your changes are reflected in the help menu after refreshing the page.

- **[Set the Currency and Date Format at the Account Level](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_customize_currency_set.htm&release=264.0.0&type=5)**  
    You can specify how to display dates and numbers based on the country. When you set the currency at the account level, it’s applied to all the workspaces.