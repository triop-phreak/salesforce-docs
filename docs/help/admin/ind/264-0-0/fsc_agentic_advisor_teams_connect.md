---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaee77dd82159fa3dc0eb3e53afc394e2245aca2ad97e1c35df7ff77bc583def
title: Connect Salesforce and Microsoft Teams for Agentic Advisor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agentic_advisor_teams_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agentic_advisor_teams_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cd5e7f296191e54088da5e8b0205ea498ca9b037c7a22e5e770594058f88905
description: Connect your Salesforce org to your Microsoft tenant so advisors can use Agentic Advisor in Microsoft Teams. Turn on Agentic Advisor for Microsoft Teams, register your org with your Microsoft tenant, and then optionally set up single sign-on (SSO).
products:
  - Financial Services
release: "264"
---
# Connect Salesforce and Microsoft Teams for Agentic Advisor

Connect your Salesforce org to your Microsoft tenant so advisors can use Agentic Advisor in Microsoft Teams. Turn on Agentic Advisor for Microsoft Teams, register your org with your Microsoft tenant, and then optionally set up single sign-on (SSO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d89770e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89770e76 ">To connect Salesforce and Microsoft Teams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89770e76 ">System Administrator Profile</td>

          </tr>
        </tbody>
      </table>

Before you start, make sure you have:

- A Microsoft Global Administrator account
- Access to the Azure portal and Microsoft Entra ID
- A Salesforce admin account

Advisors can connect to Agentic Advisor in Microsoft Teams in two ways.

- **Sign in with Salesforce.** Advisors sign in with their Salesforce credentials.
- **Single sign-on (SSO).** Advisors sign in with their Microsoft account.

All admins complete these tasks.

- Turn On Microsoft Teams Integration for Agentic Advisor
- Connect Your Microsoft Tenant to Salesforce

To let advisors sign in with their Microsoft account, also complete SSO configuration for Agentic Advisor on Microsoft Teams.

## Turn On Microsoft Teams Integration for Agentic Advisor

Turn on the toggle for Agentic Advisor for Microsoft Teams so that Salesforce installs an External Client App with the same name, which connects Microsoft Teams to your org. The Validate User Identity By Auth Provider flow also becomes available in Flows for single sign-on setup.

1. From Setup, in the Quick Find box, enter Agentic Advisor, and then select **Agentic Advisor**.
2. Go to the External Surfaces section.
3. Turn on the toggle for **Agentic Advisor for Microsoft Teams**.
4. If you want to verify the app installation in Salesforce, then from Setup, in the Quick Find box, enter External Client App Manager, and then select **External Client App Manager**.
    
    Agentic Advisor for Microsoft Teams appears in the list as a managed app.

## Connect Your Microsoft Tenant to Salesforce

Enable Cross-Origin Resource Sharing (CORS), approve the Salesforce app, and register your org with a Microsoft Graph organization extension, so your Microsoft tenant recognizes your Salesforce org.

1. To start the connection, open the Connect Microsoft Tenant modal.
    1. From Setup, in the Quick Find box, enter Agentic Advisor, and then select **Agentic Advisor**.
    2. In the External Surfaces section, next to Connect Microsoft Tenant, click **Connect Tenant**.
2. To let Microsoft Teams access Salesforce OAuth endpoints, enable CORS for OAuth endpoints.
    
    Cross-Origin Resource Sharing (CORS) lets a web app that runs on a different domain, such as Microsoft Teams, access Salesforce resources.
    
    1. On the Turn On CORS screen, click **CORS Settings**.
    2. Under Cross-Origin Resource Sharing (CORS) Policy Settings, select **Enable CORS for OAuth endpoints**.
    3. Return to the modal, and click **Next**.
3. Find your Microsoft Entra tenant ID.
    1. Sign in to the [Azure portal](https://portal.azure.com/).
    2. On the Welcome to Azure dashboard, under Manage Microsoft Entra ID, click **View**. You can also search for Microsoft Entra ID in the top search bar.
    3. Copy the Tenant ID value.
    4. On the Copy Your Tenant ID screen, paste the value in the Tenant ID, and then click **Next**.
4. Grant admin consent for the Salesforce Multitenant Microsoft Entra Id App.
    1. On the Approve the Salesforce App screen, open the consent page.
    2. Sign in with your Microsoft Entra Global Administrator credentials when prompted.
    3. Review the requested permissions, and then click **Accept**.
    4. Return to the modal, and click **Next**.
5. Link your Salesforce org to your Microsoft Entra tenant by saving your org URL in a Microsoft Graph organization extension.
    1. On the Save Your Org URL screen, open [Microsoft Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer).
    2. Click the profile icon, select **Sign In**, and sign in with your Microsoft Entra Global Administrator credentials.
    3. Click the profile icon again, and select **Consent to permissions**.
    4. Search for `Organization.ReadWrite.All`.
    5. Select **Consent** for the permission, and approve the request.
    6. In Graph Explorer, set the HTTP method to **POST**.
    7. From the modal, copy the URL, and enter it as the endpoint.
        
        The URL looks like this, where `<YOUR_TENANT_ID>` is your Microsoft Entra tenant ID.
        
        ```
        https://graph.microsoft.com/v1.0/organization/<YOUR_TENANT_ID>/extensions/
        ```
    8. From the modal, copy the Request Body, and enter it in the Request body.
        
        The request body already includes your Salesforce org URL. The JSON looks like this.
        
        ```
        {
          "extensionName": "com_sf_ngw_teams_config",
          "salesforceOrgUrls": ["<YOUR_ORG_URL>"],
          "salesforceSsoProvider": ""
        }
        ```
        
        Leave `salesforceSsoProvider` empty. You set the value when you configure single sign-on.
    9. Click **Run Query**.
        
        A successful request returns the HTTP status `201 Created`.
    10. Return to the modal, and click **Finish**.

## Configure SSO for Agentic Advisor for Microsoft Teams

Set up single sign-on (SSO) so advisors can sign in to Agentic Advisor in Microsoft Teams with their Microsoft account. Register a Microsoft Entra ID app, clone and activate the sign-in flow, create an authentication provider in Salesforce, add the callback URL to your Entra ID app, and then turn on SSO in Teams.

You must connect your Microsoft tenant before you set up SSO.

1. To start the setup, open the Enable Single Sign-On modal.
    1. On the Agentic Advisor setup page, in the External Surfaces section, next to Enable Single Sign-On, click **Set Up SSO**.
2. To set up Microsoft as the sign-in method, register an app in Microsoft Entra ID.
    
    Salesforce uses this app to hand the sign-in to Microsoft.
    
    1. On the Register an App screen, open App registrations in the [Azure portal](https://portal.azure.com/).
    2. In the Azure portal, under Manage Microsoft Entra ID, click **View**.
    3. From the left navigation menu, under Manage, select **App registrations**.
    4. Select **\+ New registration**.
    5. Enter a descriptive name, such as Agentic Advisor for Wealth SSO.
    6. Click **Register**.
    7. On the application overview page, copy the Application (client) ID, and paste it in the modal.
    8. Select **Certificates & secrets**, and add a client secret.
    9. Copy the secret **Value**, not the Secret ID, and paste it in the modal.
        
        Microsoft shows the value only once.
    10. Click **Next**.
3. To verify advisors when they sign in with their Microsoft account, clone and activate the sign-in flow in Salesforce.
    
    The flow first checks whether the advisor's Microsoft account is already linked to a Salesforce user. When no linked account exists, the flow matches the advisor's email address to an active Salesforce user. When no active user matches, the flow stops the sign-in.
    
    1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    2. Open Validate User Identity By Auth Provider, and then select **Save As** > **A New Flow**.
    3. Enter a label for the new flow, such as Validate User Identity By Auth Provider from Microsoft, and then click **Save**.
    4. Activate the new flow.
    5. Return to the modal, and click **Next**.
4. To authenticate advisors through Microsoft, create a Microsoft authentication provider in Salesforce.
    1. On the Create the Auth Provider screen, open Auth Providers, and click **New**.
    2. In the Provider Type, select **Microsoft**.
    3. For Name, enter `microsoft_auth_provider`.
    4. For URL Suffix, enter `microsoft_auth_provider`.
    5. For Consumer Key, enter the Application (client) ID you copied in step 2.
    6. For Consumer Secret, enter the client secret value you copied in step 2.
    7. For Authorize Endpoint URL, enter `https://login.microsoftonline.com/<YOUR_TENANT_ID>/oauth2/v2.0/authorize`.
        
        Replace `<YOUR_TENANT_ID>` with your Microsoft Entra tenant ID.
    8. For Token Endpoint URL, enter `https://login.microsoftonline.com/<YOUR_TENANT_ID>/oauth2/v2.0/token`.
        
        Replace `<YOUR_TENANT_ID>` with your Microsoft Entra tenant ID.
    9. For User Info Endpoint URL, enter `https://graph.microsoft.com/oidc/userinfo`.
    10. In the Registration Handler Type, select **Flow**.
    11. In the Registration Handler, select the flow you cloned in step 3.
    12. Set Execute Registration As a user account with only the Manage Users permission to maintain security best practices.
    13. Save your changes.
        
        Salesforce opens the detail page for your new authentication provider.
    14. On the Auth Provider detail page, find the generated Callback URL and copy it.
        
        Keep the URL handy. In the next step, you add it to your Microsoft Entra ID app so that Microsoft knows where to send advisors after they sign in.
    15. Return to the modal, and click **Next**.
5. Add the Callback URL to your Microsoft Entra ID app as a redirect URI to establish the connection.
    
    Microsoft sends advisors back to Salesforce only through a redirect URI that is registered on the app.
    
    1. On the Add the Callback URL screen, open the app you created in step 2 in App registrations on the Microsoft Azure portal.
    2. From the left navigation menu, under Manage, select **Authentication**.
    3. Click **\+ Add a platform**, and then select **Web**.
    4. From the modal, copy the Callback URL, and paste it under Redirect URIs.
    5. Click **Configure**, and then return to the modal and click **Next**.
6. To turn on SSO in Teams, add your authentication provider to the Microsoft Graph organization extension.
    
    1. On the Turn On SSO in the Teams screen, open [Microsoft Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer).
    2. Set the HTTP method to **POST**.
    3. From the modal, copy the URL, and enter it as the endpoint.
        
        The URL looks like this, where `<YOUR_TENANT_ID>` is your Microsoft Entra tenant ID.
        
        ```
        https://login.microsoftonline.com/<YOUR_TENANT_ID>/oauth2/v2.0/token
        ```
    4. From the modal, copy the Request Body, and enter it in the Request body.
        
        The JSON looks like this.
        
        ```
        {
          "extensionName": "com_sf_ngw_teams_config",
          "salesforceOrgUrls": ["<YOUR_ORG_URL>"],
          "salesforceSsoProvider": "microsoft_auth_provider"
        }
        ```
    5. Click **Run Query**, and verify that the request succeeds.
    6. Return to the modal, and click **Finish**.
    
    After you finish, the Enable Single Sign-On step on the setup page is marked configured. Advisors can sign in to Agentic Advisor in Microsoft Teams with their Microsoft account.