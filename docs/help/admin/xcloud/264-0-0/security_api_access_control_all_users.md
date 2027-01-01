---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79d2f9e00728fe48bfa1443bd36d930a3240661583aa4eb4f2eb2bbac347a5b5
title: Restrict Access to APIs with Connected Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_api_access_control_all_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_api_access_control_all_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 829ec4e4c9fb322897292dd2aabfb77b8154a4ae9b9f3862b686dccd41be162f
description: You can use API Access Control to restrict users from accessing your Salesforce APIs, unless they’re pre-authorized through an approved connected app. Connected apps integrate external applications with Salesforce APIs. With API Access Control, you can lock down all connected apps’ access to Salesforce APIs and then approve (allowlist) specific connected apps. Using profiles and permission sets, you can then grant users access to an approved connected app. These users can access APIs through the connected app.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Restrict Access to APIs with Connected Apps

You can use API Access Control to restrict users from accessing your Salesforce APIs, unless they’re pre-authorized through an approved connected app. Connected apps integrate external applications with Salesforce APIs. With API Access Control, you can lock down all connected apps’ access to Salesforce APIs and then approve (allowlist) specific connected apps. Using profiles and permission sets, you can then grant users access to an approved connected app. These users can access APIs through the connected app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8856e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">To read, create, update, or delete connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">To update all fields except Profiles, Permission Sets, and Service Provider
              SAML Attributes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">To update Profiles, Permission Sets, and Service Provider SAML
              Attributes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">Customize Application AND Modify All Data AND Manage Profiles and Permission
              Sets</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">To rotate the consumer key and consumer secret:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">Allow consumer key and secret rotation</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">To install and uninstall connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">
              <p>Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All Data OR Manage Connected
                Apps</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">To install and uninstall packaged connected apps:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8856e52 ">
              <p>Download AppExchange Packages AND Customize Application AND either</p>
              <p style="margin-bottom:0;">Modify All
                Data OR Manage Connected Apps</p>
            </td>
          </tr>
        </tbody>
      </table>

To enable this feature, request API Access Control from Salesforce Customer Support.

Salesforce creates connected apps for common Salesforce apps and automatically installs them in your org. It’s your responsibility to approve these connected apps and grant access to users.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_important.png)

Important If users have the Use Any API Client permission, they can access any app, including all connected apps. But use this permission with extreme caution. It’s intended only for a limited number of admins.

1. From Setup, in the Quick Find box, enter API Access Control, and then select **API Access Control**.
2. Click **Edit**, and then select **For admin-approved users, limit API access to only allowlisted connected apps**.
    
    All connected apps that are installed in the org are set to the Admin approved users are pre-authorized Permitted Users policy. This policy limits user access to users with the associated profile or permission set assigned to the app. See [Manage OAuth Access Policies for a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage_oauth.htm&language=en_US).
    
    If you’re working with a JWT bearer flow, the change in the UI is reflected in the API. However, with any other flow, when you enable the **For admin-approved users, limit API access to only allowlisted connected apps** org preference, the updated Permitted Users policies appear only in the UI. Because the org preference overrides the API but doesn’t change it, the new policies aren’t reflected on ConnectedApplication objects. For example, even though the org preference sets all connected apps to Admin approved users are pre-authorized, the OptionsAllowAdminApprovedUsersOnly field on a ConnectedApplication object can indicate that it’s set to All users may self-authorize instead. Use the Permitted Users policies in the UI as your source of truth.
    
    With this org preference disabled, Permitted Users policies are the same in the UI and API in all flows. For more information on accessing a connected app via the API, see the [ConnectedApplication object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_connectedapplication.htm) in the SOAP API Developer Guide.
3. To allow users of pages with Visualforce domains to override this limitation and access APIs, select **Allow Visualforce pages to access APIs**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_important.png)
    
    Important For this option to work, users must have the API Enabled user permission.
    
    This option allows API calls from only Visualforce domains. API calls from other domains are denied access.
    
    If you don’t select this option, users can’t access Salesforce APIs through Visualforce domains. Also, client apps that call `getSessionId()` are denied access.
4. Save your changes.
5. Grant users access to a connected app by assigning them the associated profile or permission set assigned to the app. See [Manage Other Access Settings for a Connected App](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&language=en_US).
    
    The connected app is now approved and the users associated with the profiles or permission sets assigned to the connected app are pre-authorized.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note If you allowlist connected apps in your org and don’t receive the expected scopes, take these steps:
    
    - From Setup, in the Quick Find box, enter OAuth, and then select **Connected Apps OAuth Usage**.
    - For the allowlisted connected app, click **Block**.
    - For the allowlisted connected app, click **Unblock**.

After enabling this API Access Control restriction, you can approve additional connected apps.

- From Setup, in the Quick Find box, enter Connected Apps, and then select **Connected Apps OAuth Usage**.
- Under Actions, if **Unblock** is disabled, the connected app isn’t approved.
- To approve the connected app, install the app.
- Grant users access to the connected app.