---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c71bbfb443e7d51f91a5013bb10d6116236690fffefd84e01632cd63fedeb30
title: Restrict Customers and Partners from Accessing APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_api_access_control_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_api_access_control_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a5929c70b8758eed26f082e53ce6879f574a52687179e7e41754c6591e26325
description: You can use API Access Control to restrict customers and partners from accessing APIs, unless they’re using a connected app that is installed in the Experience Cloud site. Connected apps integrate external applications with Salesforce APIs. You can select which connected apps to install in the Experience Cloud site to limit access to APIs.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Restrict Customers and Partners from Accessing APIs

You can use API Access Control to restrict customers and partners from accessing APIs, unless they’re using a connected app that is installed in the Experience Cloud site. Connected apps integrate external applications with Salesforce APIs. You can select which connected apps to install in the Experience Cloud site to limit access to APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84753e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">To read, create, update, or delete connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">To update all fields except Profiles, Permission Sets, and Service Provider
              SAML Attributes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">To update Profiles, Permission Sets, and Service Provider SAML
              Attributes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">Customize Application AND Modify All Data AND Manage Profiles and Permission
              Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">To rotate the consumer key and consumer secret:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">Allow consumer key and secret rotation</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">To install and uninstall connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">To install and uninstall packaged connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84753e52 ">
              <p>Download AppExchange Packages AND Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All
                Data OR Manage Connected Apps</p>
            </td>
          </tr>
        </tbody>
      </table>

To enable this feature, request API Access Control from Salesforce Customer Support.

After enabling this limitation, you can further define which users can access a connected app through the OAuth Permitted Users policy. See [Manage OAuth Access Policies for a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage_oauth.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_important.png)

Important If users have the Use Any API Client permission, they can access any app, including all connected apps. Use this permission with extreme caution. It’s only intended for a limited number of admins.

1. From Setup, in the Quick Find box, enter API Access Control, and select **API Access Control**.
2. Click **Edit**, and select **For customers and partners, limit API access to only installed connected apps**.
    
    Customers and partners can access Salesforce APIs only if they’re using an installed connected app. Install a connected app on the Connected Apps OAuth Usage page.
3. To allow users of Visualforce pages to override this limitation and access APIs, select **Allow Visualforce pages to access APIs**.
    
    If you don’t select this option, users that access Salesforce APIs through Visualforce are denied access. Also, client apps that call `getSessionId()` are denied access.
4. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note If you allowlist connected apps in your org and don’t receive the expected scopes, take these steps:
    
    - From Setup, in the Quick Find box, enter OAuth, then select **Connected Apps OAuth Usage**.
    - For the allowlisted connected app, click **Block**.
    - For the allowlisted connected app, click **Unblock**.

## Grant Customers and Partners Access to Uninstalled or Blocked Connected Apps

After enabling this API Access Control restriction, you can grant customers and partners access to connected apps that are uninstalled or blocked. Org users can still access connected apps that are uninstalled.

1. From Setup, in the Quick Find box, enter Connected Apps, and select **Connected Apps OAuth Usage**.
2. Under Actions
    - Click **Install** if the connected app isn’t installed.
    - Click **Unblock** to allow users to access the connected app.