---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8bd331dbf48af52a449dfaaec48aeb44043598f1df973c66b1a2e389b931176
title: Configure OAuth for Snowflake Connections on Tableau Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/config_oauth_snowflake.md
canonical_url: https://help.tableau.com/current/server/en-gb/config_oauth_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a89a3cf0a36401b854682e49ebdde4917ebd2f8163287491455a70f28af19abe
description: Configure OAuth for Snowflake connections on Tableau Server using TSM or per site.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Configure OAuth for Snowflake Connections on Tableau Server

There are multiple ways you can configure OAuth for Snowflake connections, depending on which version of Tableau Server you are using and how many sites you are updating. This topic covers configuration for each available option.

- For all versions of Tableau up to and including version 2024.1, the Tableau Snowflake connector by default uses an OAuth proxy hosted in AWS (GALOP), which uses a common client ID and secret. You can optionally configure Tableau Server to use a new OAuth service that runs in the same location as that instance of Tableau. This requires providing your own client ID and secret, which is referred to as custom OAuth and can be configured using the instructions below.
- Starting in 2024.2, the GALOP proxy will be deprecated and the instructions below for setting up custom OAuth will be **required**, as it will now use the local OAuth service for authentication.
- For Tableau Desktop and Tableau Cloud versions 2024.3 and beyond, you can configure a third-party IdP (external OAuth) for Snowflake. For more information, see [External OAuth for Snowflake](https://help.tableau.com/current/server/en-gb/snowflake_oauth_idp.htm).

The benefits provided by custom OAuth include:

- Improved security
- You can use OAuth in isolated environments that cannot connect to the OAuth Proxy (GALOP).
- You don't have to safe-list the GALOP IP addresses to run the OAuth flow in AWS PrivateLink or Azure Private Link VPCs.

## Step 1: Set Up and Register OAuth Client With Snowflake

To use a custom OAuth setup in Tableau Server, you must first set up and register your OAuth client and obtain a Client ID and Client Secret in Snowflake. For Tableau Server versions 2024.2 and later, this step is required, regardless of which configuration option you are using. To register a custom OAuth client with Snowflake, follow the steps described in [Configure Snowflake OAuth for Custom Clients](https://docs.snowflake.com/en/user-guide/oauth-custom.html#configure-snowflake-oauth-for-custom-clients).  

After have you registered your OAuth client in Snowflake using the steps from the Snowflake article linked above, you’ll use the following Snowflake parameters to configure Tableau Server:

- Account instance URL
- Client ID
- Client secret
- Redirect URL

**Note**: The Redirect URL is the same when entered both on the Snowflake and Tableau sides. The format is:  
https://<your\_tableau\_server\_url>.com/auth/add\_oauth\_token  

## Step 2: Configure Tableau Server to use OAuth for Snowflake

### Option 1: Configure OAuth for Snowflake Connections using TSM

We recommend using this option when you need to update several Tableau Server sites at once.

**Note:** This configuration option is not available for use on Tableau Cloud.

1. (Versions 2024.1 and earlier) On the Tableau Server computer, run the following command to enable the Snowflake OAuth service:
    
    `tsm configuration set -k native_api.enable_snowflake_privatelink_on_server -v true`
    
    **Note:** For versions 2024.2 and newer, skip step 1 regardless of whether a Snowflake private connection is being used or not.
2. Copy, paste, and customize the following command in a text editor:
    
    `tsm configuration set -k oauth.snowflake.clients -v " [{\"oauth.snowflake.instance_url\":\"https://account.snowflakecomputing.com\", \"oauth.snowflake.client_id\":\"client_id_string\", \"oauth.snowflake.client_secret\":\"client_secret_string\", \"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" }]"`
    
    The `oauth.snowflake.clients` key takes an array of key pairs. Each element in the key pair must be encapsulated by double quotes. Double quotes must be escaped as `\"`.
    
    To specify multiple account instance URLs, separate each additional OAuth client wrapped in braces ({}) with a comma (,), as in this example:
    
    `tsm configuration set -k oauth.snowflake.clients -v " [{\"oauth.snowflake.instance_url\":\"https://account.snowflakecomputing.com\",\"oauth.snowflake.client_id\":\"client_id_string1\",\"oauth.snowflake.client_secret\":\"client_secret_string1\",\"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" },{\"oauth.snowflake.instance_url\":\"https://account2.snowflakecomputing.com\",\"oauth.snowflake.client_id\":\"client_id_string2\",\"oauth.snowflake.client_secret\":\"client_secret_string2\",\"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" }]"`
    
    Replace the values for each key:
    
    - Account instance URL: `oauth.snowflake.instance_url`
    - Client ID: `oauth.snowflake.client_id`
    - Client secret: `oauth.snowflake.client_secret`
    - Redirect URL: `oauth.snowflake.redirect_uri`
    
    **Note**: Before running the command, verify the syntax carefully. TSM won’t validate this input.
    
    Copy the command into TSM CLI and run the command.
3. Enter the following command to apply the changes:
    
    `tsm pending-changes apply`
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server/en-gb/cli_pending-changes.htm#pending-changes-apply).

### Option 2: Configure OAuth for Snowflake Connections by Site

**Note**: This option is also available for Tableau Cloud starting with version 2024.2.

You can configure a custom Snowflake OAuth client at the site level by using the Tableau Server UI.

Consider configuring a custom OAuth client at the site level to:

1. Override an OAuth client if configured for the server
2. Enable support for securely connecting to data that requires unique OAuth clients.

When a custom OAuth client is configured, the site-level configuration takes precedence over any server-wide configuration and all newly added OAuth credentials use the site-level OAuth client by default. No Tableau Server restart is required for the site-level custom OAuth configurations to take effect.

**Important:** Existing OAuth credentials established before the custom OAuth client is configured are temporarily usable, but both Tableau Server administrators and users must update their saved credentials to help ensure uninterrupted data access.

#### Step 1: Prepare the OAuth client ID, client secret and redirect URL

Before you can configure the custom OAuth client, you need the information listed below. After you have this information prepared, you can register the custom OAuth client for the site. For more information, see the section **Step 1: Set Up and Register OAuth Client With Snowflake**, above.

- **Account instance URL**
- **OAuth client ID and client secret:** First register the OAuth client with the data provider (connector) to retrieve the client ID and secret generated for Tableau Server.
- **Redirect URL:** Note the correct redirect URL. You will need this during the registration process in **Step 2: Add OAuth Client to Tableau Server site** below.
    
    https://<your\_tableau\_server\_url>.com/auth/add\_oauth\_token

#### Step 2: Add OAuth Client to Tableau Server site

Follow the procedure described below to register the custom OAuth client to the site.

1. (Versions 2024.1 and earlier) On the Tableau Server computer, run the following two commands to enable the Snowflake OAuth service:
    
    `tsm configuration set -k native_api.enable_snowflake_privatelink_on_server -v true`
    
    `tsm pending-changes apply`
    
    **Note:** For versions 2024.2 and newer, skip step 1 regardless of whether a Snowflake private connection is being used or not.
2. Sign in to your Tableau Server site using your admin credentials and navigate to the Settings page.
3. Under OAuth Clients Registry, click the Add OAuth Client button.
4. Enter the required information, including the information from **Step 1** above:
    
    1. For Connection Type, select the connector whose custom OAuth client you want to configure.
    2. OAuth Instance URL is required if multiple OAuth clients are being registered. Otherwise, it is optional.
    3. For Client ID, Client Secret and Redirect URL, enter the information you prepared in **Step 1** above.
    4. Click the Add OAuth Client button to complete the registration process.
    
    ![](/tableau/current/en-gb/server/en-gb/Img/oauth_custom.png)
5. Click the Save button at the bottom or top of the Settings page to save changes.

#### Step 3: Validate and update saved credentials

To help ensure uninterrupted data access, you (and your site users) must delete the previous saved credentials and add it again to use the custom OAuth client for the site.

1. Navigate to your My Account Settings page.
2. Under Saved Credentials for Data Sources, do the following:
    
    1. Click Delete next to the existing saved credentials for the connector whose custom OAuth client you configured in **Step 2: Add OAuth Client to Tableau Server site** above.
    2. Next to connector name, click Add and follow the prompts to 1) connect to the custom OAuth client you configured in **Step 2: Add OAuth Client to Tableau Server site** above and 2) save the latest credentials.

#### Step 4: Notify users to update their saved credentials

Make sure you notify your site users to update their saved credentials for the connector whose custom OAuth client you configured in **Step 2: Add OAuth Client to Tableau Server site** above. Site users can use the procedure described in [Update saved credentials](https://help.tableau.com/current/server/en-gb/manage_stored_credentials.htm#oauth_update_credentials) to update their saved credentials.

## Forward proxy for OAuth authentication

For more information about setting up a forward proxy with OAuth authentication for Tableau Server (Windows only), see [Configure a Forward Proxy for OAuth Authentication](https://help.tableau.com/current/pro/desktop/en-gb/config_proxy_oauth.htm#server) in the Tableau Help.