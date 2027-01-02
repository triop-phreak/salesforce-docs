---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed21b3baa534d3d53a7b15f2dfa101922f86cdf3370607858b60ee0294e9a1fb
title: Change Salesforce.com OAuth to Saved Credentials
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/config_oauth_sfdc.md
canonical_url: https://help.tableau.com/current/server/en-us/config_oauth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 822d924e84430713f4bfb581a75c4d310e54c000254773dec8018e4bab147a72
description: Configure Salesforce.com OAuth with saved client ID and secret credentials on Tableau Server.
---
[Skip to main content](#main-content)

# Change Salesforce.com OAuth to Saved Credentials

By default, the Salesforce.com connector uses a managed keychain for OAuth tokens that are generated for Tableau Server by the data provider and shared by all users in the same site. You can configure Tableau Server with saved client ID and client secret. There are three scenarios where you might want to do this:

- **Salesforce connector**—If you're using the Salesforce connector, you can configure Tableau Server with an OAuth client ID and secret, so the connector can use saved credentials.
- **Write to CRM Analytics**—If you're writing Tableau Prep flow data to Salesforce CRM Analytics (version 2022.3 and later), configure Tableau Server with an OAuth client ID and secret, so the flow can run in Tableau Server using saved credentials.
- **Einstein Discovery**—If you are integrating Einstein Discovery extensions with Tableau Server, you need to do this OAuth client ID and secret configuration. The ability to integrate Einstein Discovery and Tableau Server was added in version 2021.1.0. For more information, see [Configure Einstein Discovery Integration](https://help.tableau.com/current/server/en-us/config_einstein_extensions.htm).

This topic describes how to set up your Salesforce.com data sources and Einstein Discovery extensions for OAuth saved credentials. Complete these steps for each Tableau Server instance.

For more information about managed keychain and saved credentials, see [OAuth Connections](https://help.tableau.com/current/server/en-us/protected_auth.htm)

**Notes:** 

- The Salesforce connector requires managed keychain (default), server-wide OAuth, or site-specific OAuth.
- To use saved credentials for a site, server-wide OAuth must be configured first.
- Server-wide OAuth can be used whether site-wide OAuth is configured.
- If using site-specific OAuth, each site must be configured individually.
- To support live connection prompts, editing connections, and web authoring, convert managed keychain to saved credentials to avoid errors.

### Summary of steps

Set up OAuth by following these general steps:

1. Configure application integration by creating an external client app (recommended) or connected app (deprecated) in Salesforce.
2. Use the information you obtained in step 1 to configure Tableau Server.
3. (Optional) Configure site-specific OAuth.

## Step 1: Configure app integration in Salesforce

To enable Tableau integration with Salesforce, you must first configure application integration in Salesforce. We strongly recommend using external client apps. If available, you can use Salesforce connected apps.

### Salesforce external client app (recommended)

Starting in Spring '26, Salesforce, external client apps are the next generation of connected apps and are recommended for enabling Tableau integration with Salesforce.

1. Sign in to your Salesforce.com developer account, click your user name in the upper-right of the page, and then select Setup.
2. In the left navigation pane, under Apps, select App Manager.
3. In the Lightning Experience App Manager, click New External Client App.
4. In the External Client App Manager, configure required Customer Key, Customer Secret, and the Callback URL needed in Step 2.
5. Click Create.
6. After you create the app, select the Settings tab.
7. Check the Consumer Key and Secret in the OAuth Settings.

When finished, go to **Step 2: Configure Tableau Server for Salesforce.com OAuth**.

For more information about creating an external client app, see [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) in the Salesforce Help.

### Salesforce connected app (deprecated)

> [!WARNING]
> 
> **Important:** Starting in the Spring '26 release of Salesforce, connected app creation is restricted. You can continue to use existing connected apps during and after Spring '26 but using external client apps are strongly recommended. For more information, see the following in the Salesforce Help: [New connected apps can no longer be created in Spring '26](https://help.salesforce.com/s/articleView?id=005228017), [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5), and [Connected App to External Client App Migration.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

**Note:** This procedure documents the process in Salesforce Lightning. If you are using the traditional interface, the navigation may be different but the configuration is the same.

1. Sign in to your Salesforce.com developer account, click your user name in the upper-right, and then select Setup.
2. In the left navigation pane, underApps, search for "External Client Apps" and then select External Client App Settings.
3. Click New Connected App.
4. In Basic Information, give the app a name, tab through the api field so it will self-populate in the correct format, and enter a contact email for the app.
5. In the API \[Enable OAuth Settings\] section, select Enable OAuth Settings.
6. In the new OAuth settings that appear, for Callback URL, type the fully qualified domain name of your server, using the `https` protocol, and append the following text to the URL: `auth/add_oauth_token`.
    
    For example:
    
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Move the following items from Available OAuth Scopes to Selected OAuth Scopes:
    
    - Access the identity URL service (id, profile, email, address, phone)
    - Manage user data via APIs (api)
    - Perform requests any time (refresh\_token, offline access)
8. Click Save.

After you save the app, Salesforce populates the API section with the following IDs that you will use to configure Tableau Server:

- Consumer Key
- Consumer Secret
- Callback URL

## Step 2: Configure Tableau Server for Salesforce.com OAuth

Once you've enabled Tableau integration with Salesforce and you have the Customer Key, Customer Secret, and the Callback URL, you can configure Tableau Server for Salesforce data connections and outputs, and Einstein Discovery.

1. On the Tableau Server computer, at a command prompt, run the following commands:
    
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`
    
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`
    
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Optional) To change the default login server, type the following command:
    
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Enter the following command to apply changes:
    
    `tsm pending-changes apply`
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server/en-us/cli_pending-changes.htm#pending-changes-apply).

## Configure custom OAuth for a site

You can configure a custom Salesforce OAuth client for a site.

Consider configuring a custom OAuth client to 1) override an OAuth client if configured for the server or 2) enable support for securely connecting to data that requires unique OAuth clients.

When a custom OAuth client is configured, the site-level configuration takes precedence over any server-side configuration and all new OAuth credentials created use the site-level OAuth client by default. No Tableau Server restart is required for the configurations to take effect.

**Important:** Existing OAuth credentials established before the custom OAuth client is configured are temporarily usable but both server administrators and users must update their saved credentials to help ensure uninterrupted data access.

### 1: Prepare the OAuth client ID, client secret value, and redirect URL

Before you can configure the custom OAuth client, you need the information listed below. After you have this information prepared, you can register the custom OAuth client for the site.

- **OAuth client ID and client secret value:** First register the OAuth client with the data provider (connector) to retrieve the client ID and secret value generated for Tableau Server.
- **Redirect URL:** Note the correct redirect URL. You will need this during the registration process in **Step 2** below.
    
    https://<your\_server\_name>.com/auth/add\_oauth\_token
    
    For example, https://example.com/auth/add\_oauth\_token

### 2: Register the OAuth client ID and client secret

Follow the procedure described below to register the custom OAuth client to the site.

1. Sign in to your Tableau Server site using your admin credentials and navigate to the Settings page.
2. Under OAuth Clients Registry, click the Add OAuth Client button.
3. Enter the required information, including the information from **Step 1** above:
    
    1. For Connection Type, select the connector whose custom OAuth client you want to configure.
    2. OAuth Instance URL is required if multiple OAuth clients are being registered. Otherwise, it is optional.
    3. For Client ID, Client Secret, and Redirect URL, enter the information you prepared in **Step 1** above.
    4. Click the Add OAuth Client button to complete the registration process.
    
    ![A form for the creation of an OAuth client, including fields for connection type, OAuth instance URL, client ID, client secret, and redirect URL.](/tableau/current/en-us/server/en-us/Img/oauth_custom.png)
4. (Optional) Repeat step 3 for all supported connectors.
5. Click the Save button at the bottom or top of the Settings page to save changes.

### 3: Validate and update saved credentials

To help ensure uninterrupted data access, you (and your site users) must delete the previously saved credentials and add it again to use the custom OAuth client for the site.

1. Navigate to your My Account Settings page.
2. Under Saved Credentials for Data Sources, do the following:
    
    1. Click Delete next to the existing saved credentials for the connector whose custom OAuth client you configured in **Step 2** above.
    2. Next to connector name, click Add and follow the prompts to 1) connect to the custom OAuth client configured in **Step 2** above and 2) save the latest credentials.

### 4: Notify users to update their saved credentials

Make sure you notify your site users to update their saved credentials for the connector whose custom OAuth client you configured in **Step 2** above. Site users can use the procedure described in [Update saved credentials](https://help.tableau.com/current/server/en-us/manage_stored_credentials.htm#oauth_update_credentials) to update their saved credentials.

## Manage access tokens

After you configure the server for OAuth, you can allow users to manage their own access tokens in their profile settings, or you can manage the tokens centrally. For more information, see [Allow Saved Access Tokens](https://help.tableau.com/current/server/en-us/allow_saved_tokens.htm).

## Forward proxy for OAuth authentication

For more information about setting up a forward proxy with OAuth authentication for Tableau Server (Windows only), see [Configure a Forward Proxy for OAuth Authentication](https://help.tableau.com/current/pro/desktop/en-us/config_proxy_oauth.htm#server) in the Tableau Help.