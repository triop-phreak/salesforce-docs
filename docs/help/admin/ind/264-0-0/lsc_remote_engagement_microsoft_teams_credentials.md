---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab44454dfc7e2b82e30f6dbf83d72608a1e46c5b67eec034e9494cf1ae3b95c6
title: Configure Credentials for Remote Engagement with Microsoft Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_microsoft_teams_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e976a88e5267a072e37546b00ff076be9b250160c2d88a9b600ca11f9ad7fec1
description: The Life Sciences Customer Engagement managed package includes the named and external credentials that support remote engagement with Microsoft Teams. To complete the setup, register an application in Microsoft Azure. Then, use the Microsoft Azure app details to update the named credential configuration in your Salesforce org. The named credential configuration enables secure authentication between Salesforce and Microsoft Teams and allows Life Sciences Customer Engagement to create and start Microsoft Teams meetings on behalf of users.
products:
  - Life Sciences
release: "264"
---
# Configure Credentials for Remote Engagement with Microsoft Teams

The Life Sciences Customer Engagement managed package includes the named and external credentials that support remote engagement with Microsoft Teams. To complete the setup, register an application in Microsoft Azure. Then, use the Microsoft Azure app details to update the named credential configuration in your Salesforce org. The named credential configuration enables secure authentication between Salesforce and Microsoft Teams and allows Life Sciences Customer Engagement to create and start Microsoft Teams meetings on behalf of users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126156e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126156e68 ">To view named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126156e68 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126156e68 ">To create, edit, or delete external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126156e68 ">Manage Named Credentials or Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126156e68 ">To edit permission sets and user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126156e68 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure that users who create remote visits are assigned a Microsoft 365 license that includes Microsoft Teams calendar event and online meeting services.

## Register an App in Microsoft Azure

Register an application in Microsoft to enable access to Microsoft Graph API on behalf of the user. Follow the Microsoft instructions to complete these steps. You use the values that you save when you create the external auth identity provider in Salesforce.

1. [Register a new application in Microsoft Azure](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).
    
    Give the app a name that makes sense for your organization.
2. After you create your app, retrieve and save these values from your app’s Overview page.
    
    - Directory (tenant) ID
    - Application (client) ID
3. [Generate and save a client secret for your app](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-credentials?tabs=client-secret).
    
    Copy the client secret value immediately, as it’s available only when you first create it. If you lose the client secret value, generate a new one.
4. [Add these Microsoft Graph API permissions to your app](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-access-web-apis).
    
    - openid
    - offline\_access
    - OnlineMeetings.Read
    - Calendars.ReadWrite
    
    These permissions allow Life Sciences Customer Engagement to authenticate users with OAuth 2.0, create and manage Microsoft Teams meetings, and access calendar data for scheduling.
5. If required by your organization’s policies, [grant admin consent after you add Microsoft Graph API permissions](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-access-web-apis#more-on-api-permissions-and-admin-consent).
6. From your app’s Endpoints page, retrieve and save these endpoints for your app.
    
    - OAuth 2.0 authorization endpoint (v2)
    - OAuth 2.0 token endpoint (v2)

## Configure an External Auth Identity Provider

In Salesforce, update the external auth identity provider for the Microsoft Teams integration. The external auth identity provider allows Salesforce to obtain OAuth 2.0 tokens for secure authentication with Microsoft Teams.

Before you create the external auth identity provider in Salesforce, make sure that you retrieved these values from your Microsoft Azure app.

- Application (client) ID
- Directory (tenant) ID
- Client secret value
- OAuth 2.0 authorization endpoint (v2)
- OAuth 2.0 token endpoint (v2)

1. From Setup, in the Quick Find box, search for and select **Named Credentials**.
2. Select **External Auth Identity Providers**.
3. Select **Microsoft Teams Auth Provider (Life Sciences)**, and then click **Edit**.
4. Enter or update these values.
    
     
    | Field | Description |
    | --- | --- |
    | Client ID | Enter the Application (client) ID from your Microsoft Azure app. |
    | Client Secret | Enter the client secret from your Microsoft Azure app. |
    | Authorize Endpoint URL | In the URL, replace `/common/` with the directory (tenant) ID from your Microsoft Azure app. |
    | Token Endpoint URL | In the URL, replace `/common/` with the directory (tenant) ID from your Microsoft Azure app. |
5. Save your changes.
6. On the external auth identity provider detail page, copy the callback URL that Salesforce generated.
    
    The callback URL is also called the redirect URI.

## Set Up a Redirect URI in Microsoft Azure

To complete the OAuth 2.0 configuration for the Microsoft Teams integration, add a redirect URI to your Microsoft Azure app registration. The redirect URI lets users log into Microsoft Teams from Life Sciences Customer Engagement and then redirects users back to Salesforce after they authenticate.

1. In Microsoft Azure, return to your app.
2. In the Authentication section for your app, [add a redirect URI](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri?source=recommendations).
    
    Use the callback URL that you copied from your Salesforce external auth identity provider.

## Create a Permission Set and Grant Principal Access

In Salesforce, use a permission set to grant access to the Microsoft Teams credentials. Only users who have this permission set can authenticate with Microsoft Teams to schedule and conduct remote sessions.

If you don’t have a permission set that allows users to access external systems, create one first. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).

1. From Setup, in the Quick Find box, search for and select **Permission Sets**.
2. Open the permission set that you created for accessing external systems.
3. Grant access to Microsoft Teams OAuth 2.0 external credential for users who are assigned to this permission set.
    1. In the permission set, under Apps, click **External Credential Principal Access**.
    2. Click **Edit**.
    3. Move the principal for the Life Sciences Microsoft Teams external credential to the enabled principals column.
    4. Save your changes, and then return to the permission set.
4. Enable user external credential object permissions so that Salesforce can securely create, manage, and store encrypted access tokens that the named credential uses for callouts to Microsoft Teams.
    1. In the permission set, under Apps, click **Object Settings**.
    2. Click **User External Credentials**.
    3. Enable these permissions on the User External Credentials object.
        
        - Read
        - Create
        - Edit
        - Delete
    4. Save your changes.
5. [Assign the permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US) to all users who use Microsoft Teams to schedule and conduct remote sessions.
    
    Users can have multiple assigned permission sets. If users also have access to Twilio, grant them both permission sets.

#### See Also

- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&language=en_US)
- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)