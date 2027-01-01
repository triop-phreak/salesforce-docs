---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bae6b91d1d0f529d2c365b7021c0ef5a889815ff575a7bf0690461a570aed0a3
title: Require Users to Log In with SSO (Legacy Configuration)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sso_enforce_sso_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sso_enforce_sso_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a685bb7cc517ae6faa7511fdc992b58451b79589cdb841b52b032419c3974ff
description: By default, when you set up single sign-on, users can log in from the SSO provider or from Salesforce. To ensure that users can’t bypass your SSO system, disable their ability to log in with their Salesforce username and password so that they’re required to log in with SSO. We recommend that you don’t require SSO for Salesforce admins so that they can still access Salesforce to respond to SSO outages or other issues.
products:
  - Security
release: "264"
---
# Require Users to Log In with SSO (Legacy Configuration)

By default, when you set up single sign-on, users can log in from the SSO provider or from Salesforce. To ensure that users can’t bypass your SSO system, disable their ability to log in with their Salesforce username and password so that they’re required to log in with SSO. We recommend that you don’t require SSO for Salesforce admins so that they can still access Salesforce to respond to SSO outages or other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107066e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107066e58 ">To view the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107066e58 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107066e58 ">To edit the settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107066e58 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Single Sign-On Settings**.
2. Click **Edit**.
3. Select **Disable login with Salesforce credentials** and save your changes.
    
    This setting doesn’t directly disable username-password logins for all users. It applies only to users who have the “Is Single Sign-On Enabled” user permission. As long as you don’t assign this permission to users—such as admin users who must be able to log in if SSO is down— they can still log in with their Salesforce credentials when this setting is turned on.
4. To require SSO of certain users, assign them the “Is Single Sign-On Enabled” user permission.
    1. [Create a permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US) that includes the “Is Single Sign-On Enabled” user permission. Or, [add this permission to an existing permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_app_perms.htm&type=5&language=en_US).
    2. [Assign the permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US) to the users.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)
        
        Important As recommended, to exempt admins from the SSO requirement, don’t assign the “Is Single Sign-On Enabled” user permission.
5. If you change an SSO implementation that users are currently using, ensure that users know the new URL where they can access your SSO login page.