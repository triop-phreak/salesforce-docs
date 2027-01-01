---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be45526395b999b9f82908d3fa457b80e06b21fab990ed2c10eb0aaa67f74c90
title: Configure the Per-User ServiceNow Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_coexist_configure_per_user_servicenow_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_per_user_servicenow_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b67cf1b4b22a8ec6dfe6d8acc7fba5bdaac28ede2f005ba040e1234358414996
description: As a Salesforce admin, create a per-user ServiceNow credential, grant employees access to it, and create the connection that Coexist with ServiceNow uses.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Configure the Per-User ServiceNow Connection

As a Salesforce admin, create a per-user ServiceNow credential, grant employees access to it, and create the connection that Coexist with ServiceNow uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54005e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">To create external credentials, per-user principals, and named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">Manage Named Credentials</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">To create and edit permission sets and grant access to external-credential
              principals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">Assign Permission Sets AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">To create the ServiceNow connection in the Automation app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54005e59 ">Manage Integration Connections</td>

          </tr>
        </tbody>
      </table>

Get the URL for the ServiceNow instance that you connect to Salesforce. Before creating the connection, complete [Configure IP Allowlisting for Coexist with ServiceNow](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_configure_ip_allowlisting.htm&release=264.0.0&type=5 "Allow connections from Salesforce and Data 360 to your ServiceNow instance. Complete the required IP allowlisting after provisioning and before configuring Coexist connections or the agent.").

## Add the OAuth Application in ServiceNow

Create the ServiceNow application that identifies Salesforce during employee authorization.

1. In ServiceNow, under **System OAuth**, open **Application Registry** and click **New**.
2. Select **new Inbound Integration**, and choose **OAuth - Authorization code grant**.
    
    For details about the grant configuration, see [Configure an OAuth authorization code grant](https://www.servicenow.com/docs/r/platform-security/authentication/configure-an-oauth-authorization-code-grant.html) in the ServiceNow documentation.
3. Enter a name for the application and a provider name that identifies Salesforce.
    
    For example, use Salesforce AI Agent for the name and Salesforce for the provider name.
4. In **Redirect URLs**, enter a temporary callback URL, such as https://login.salesforce.com/services/authcallback/temp.
    
    Replace this URL with the Salesforce callback URL after creating the authentication provider.
5. Copy the application's client ID and client secret to a secure location, and save the application.
6. Clear **Allow access only to APIs in selected scope**, and save your changes.
    
    ServiceNow user permissions still determine which records and operations each employee can access.

## Create the Salesforce Authentication Provider

Connect the ServiceNow OAuth application to Salesforce and complete the callback configuration.

1. In Salesforce Setup, enter Auth Providers in the Quick Find box, select **Auth Providers**, and click **New**.
2. For **Provider Type**, select **Open ID Connect**.
3. Enter a name and URL suffix, such as ServiceNow\_OAuth. Enter the ServiceNow client ID in **Consumer Key** and the client secret in **Consumer Secret**.
4. Enter your ServiceNow instance URL followed by `/oauth_auth.do` in **Authorize Endpoint URL**, and followed by `/oauth_token.do` in **Token Endpoint URL**. Save the provider.
5. In **Experience Configuration**, copy the **Callback URL**.
6. Find your Salesforce org ID. See [Find Your Salesforce Organization ID](https://help.salesforce.com/s/articleView?id=000006019&language=en_US&type=1).
    
    If the ID has 15 characters, convert it to 18 characters by using the [AdminBooster Salesforce ID converter](https://www.adminbooster.com/tool/15to18).
7. In the copied callback URL, insert the 18-character org ID between `/services/authcallback/` and the URL suffix.
8. In ServiceNow, open the application that you created. Replace the temporary **Redirect URLs** value with the Salesforce callback URL, and save your changes.
    
    Use the callback format specified for your Salesforce org: `https://<Salesforce-login-host>/services/authcallback/<18-character-org-ID>/<URL-suffix>`.

## Create the External Credential and Per-User Principal

Create the external credential that each employee uses to authorize access to ServiceNow.

1. From Setup, in the Quick Find box, enter Named Credentials and then select **Named Credentials**.
2. Create an external credential.
    1. Open the **External Credentials** tab.
    2. Click **New**.
    3. In the New External Credential modal, enter a **Label** and **Name** for the credential.
        
        Use the same **Name** for the external credential and the named credential.
    4. For **Authentication Protocol**, select **OAuth 2.0**.
    5. For **Authentication Flow Type**, select **Browser Flow**.
    6. For **Identity Provider**, select **Auth Provider**, and select the authentication provider that you created.
    7. Click **Save**.
3. Create a per-user principal.
    1. On the external credential details page, in Principals section, click **New**.
    2. In the **Create Principal** modal, enter a **Parameter Name** and leave **Sequence Number** as 1.
    3. For **Identity Type**, select **Per User Principal**.
    4. Click **Save**.

## Create the Named Credential

Associate the ServiceNow instance URL with the external credential that you created.

1. From Setup, go to **Named Credentials**.
2. In the **Named Credentials** tab, and click **New**.
3. Enter a **Label** and the ServiceNow instance **URL**. For **Name**, use the same name as the external credential.
4. Under Authentication, select the **External Credential** that you created from the picklist options.
5. Click **Save**.
    
    Record the named credential's **Name** for the Automation connection.

## Grant Employees Access to the Per-User Credential

Create and assign a permission set that gives employees access to the per-user principal.

1. [Create a new permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US) for Coexist users.
2. In the permission set, under **Apps**, select **External Credential Principal Access**.
3. Click **Edit**.
4. Move the principal that you created from **Available External Credential Principals** to **Enabled External Credential Principals**.
5. Click **Save**.
6. If employees don't already have Read, Create, Edit, and Delete access to User External Credentials, grant it through the permission set. Follow the steps in [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5&language=en_US).
7. Assign the permission set to each Salesforce user who uses Coexist. See [Assign Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US) for instructions.

## Create the ServiceNow Connection

Create the connection that Salesforce Go uses to deploy the ServiceNow flows.

1. From the App Launcher, find and select **Automation**.
2. On the **Integrations** tab, click **New Connection**.
3. Find and select **ServiceNow**.
4. Click **Create Connection**.
5. Enter a connection name and description.
6. For **Authentication Protocol**, select **Named Credential**.
7. In **Named Credential**, enter the name of the named credential that you created, and click **Submit**.
8. Click **Create**.

Next, complete [Set Up the ServiceNow IT Assistance Agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_setup_servicenow_agent.htm&release=264.0.0&type=5 "From Salesforce Go, set up Coexist with ServiceNow to connect ServiceNow, create and activate the ServiceNow IT Assistance Agent, and select service catalog templates to fulfill in Salesforce instead of ServiceNow."), including the employee authorization configuration. Each employee then [authorizes access through the agent](https://help.salesforce.com/s/articleView?id=service.it_srvcs_coexist_authorize_salesforce_servicenow.htm&release=264.0.0&type=5 "Authorize Salesforce to use your ServiceNow credentials so that the ServiceNow IT Assistance Agent can access ServiceNow on your behalf.").