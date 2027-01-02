---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17cdcb58d8ec79347052dea5f3dd60166d71f04327e221deec1ae1da604c70ae
title: Connect Tableau Server to Salesforce Data Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/config_oauth_sfdc_cdp.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/config_oauth_sfdc_cdp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c54d319daf39e0ccd2f9bdd0a79311a51f81a7d701a6470e66b3d29e643b7d0c
description: Connect Tableau Server to Salesforce Data Cloud (Data 360) using OAuth and the JDBC driver.
products:
  - Data Cloud
---
[Skip to main content](#main-content)

# Connect Tableau Server to Salesforce Data Cloud

> [!WARNING]
> 
> As of 14 October 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

The Salesforce Data Cloud connector was released for Tableau Desktop and Tableau Prep in 2023.2, for Tableau Cloud in June 2023 and for Tableau Server in 2023.3. This connector seamlessly connects Tableau to Data Cloud, and is available for Tableau Desktop, Tableau Cloud, Tableau Server and Tableau Prep. Compared to the older CDP connector, the Salesforce Data Cloud connector is easier to connect with, shows object labels instead of API names and is powered by accelerated queries.

**Note**: Data Cloud was previously called Customer Data Platform (CDP). The CDP connector was deprecated in Tableau Server 2023.3, was made unavailable in Tableau Server 2024.2 and is removed entirely from Tableau Server 2025.1 and later. Existing assets that use the CDP connector must be recreated using the Salesforce Data Cloud connector.

If you're using Tableau Server 2023.1 or earlier, see [Tableau Server (version 2023.1 and earlier)](#Tableau).

## Tableau Server (version 2023.3 and later)

### Step 1: Enable app integration in Salesforce

To enable Tableau integration with Salesforce, you must first configure application integration in Salesforce. We strongly recommend using external client apps. If available, you can use Salesforce-connected apps.

#### Create an external client app (recommended)

Starting in Spring ’26, Salesforce external client apps are the next generation of connected apps and are recommended for enabling Tableau integration with Salesforce.

1. Sign in to your Salesforce.com developer account, click your username in the upper-right of the page and then select Setup.
2. In the left navigation pane, under Apps, select App Manager.
3. In the Lightning Experience App Manager, click New External Client App.
4. In the External Client App Manager, configure required Customer Key, Customer Secret and the Callback URL needed in Step 2.
5. Click Create.
6. After you have created the app, select the Settings tab.
7. Check the Consumer Key and Secret in the OAuth Settings.

When finished, go to **Step 2: Configure Tableau Server for Salesforce.com OAuth**.

For more information about creating an external client app, see [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) in the Salesforce Help.

#### Create a Salesforce-connected app (deprecated)

> [!WARNING]
> 
> **Important:** Starting in the Spring ’26 release of Salesforce, connected app creation is restricted. You can continue to use existing connected apps during and after Spring ’26 but using external client apps are strongly recommended. For more information, see the following in the Salesforce Help: [New connected apps can no longer be created in Spring ’26](https://help.salesforce.com/s/articleView?id=005228017), [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) and [Connected App to External Client App Migration.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

The Salesforce Data Cloud connector requires you to create a connected app in Salesforce.

Both the Salesforce Data Cloud connector and the Salesforce connector can use the same connected app. Therefore, if you’re already using the Salesforce connector, you only need to add the three Customer Data Platform scopes listed in step 7 to your existing connected app.

For general steps, see [Configure Basic Connected App Settings](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) in the Salesforce Help. Alternatively, follow the steps described below.

1. Sign in to your Salesforce.com developer account, click your username in the upper-right and then select Setup.
2. In the left navigation pane, underApps, search for “External Client Apps” and then select External Client App Settings.
3. Click New Connected App.
4. In Basic Information, give the app a name, tab through the API field so it will auto-populate in the correct format, and enter a contact email for the app.
5. In the API \[Enable OAuth Settings\] section, select Enable OAuth Settings.
6. In the new OAuth settings that appear, for Callback URL, type the fully qualified domain name of your server, using the `https` protocol, and append the following text to the URL: `auth/add_oauth_token`.  
    For example:  
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Move the following items from Available OAuth Scopes to Selected OAuth Scopes:
    - Access the identity URL service (ID, profile, email, address, phone)
    - Manage user data via APIs (api)
    - Perform requests any time (refresh\_token, offline access)
    - Perform ANSI SQL queries on Customer Data Platform data (cdp\_query\_api)
    - Manage Customer Data Platform profile data (cdp\_profile\_api)
    - Manage Customer Data Platform Ingestion API data (cdp\_ingest\_api)
8. Click Save.

After you have saved the app, Salesforce populates the API section with the following IDs that you’ll use to configure Tableau Server:

- Consumer Key
- Consumer Secret
- Callback URL

### Step 2: Configure Tableau Server for Salesforce.com OAuth

Once your connected app is created in Salesforce and you have the Customer Key, Customer Secret and the Callback URL, you can configure Tableau Server for Salesforce data connections and outputs and Einstein Discovery.

1. On the Tableau Server computer, at a command prompt, run the following commands:  
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`  
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`  
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Optional) To change the default login server, type the following command:  
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Enter the following command to apply changes:  
    `tsm pending-changes apply`  
    If the pending changes require a server restart, the pending-changes apply command will display a prompt to let you know a restart will occur. This prompt is displayed even if the server is stopped, but in that case there’s no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see tsm pending-changes apply.

## Configure custom OAuth for a site

For setup instructions, see the [OAuth Connections](https://help.tableau.com/current/server-linux/en-gb/protected_auth.htm#configure-custom-oauth-for-a-site) topic.

## Tableau Server (version 2023.1 and earlier)

> [!WARNING]
> 
> **Important:** The Customer Data Platform was deprecated in October 2023, was made unavailable in Tableau Server 2024.2 and is removed entirely from Tableau Server 2025.1 and later. If you’re using assets that use the CDP connector, Tableau strongly recommends you upgrade and use the Salesforce Data Cloud connector instead.

This section describes how to connect from Tableau Server to the Salesforce Customer Data Platform through OAuth authentication.

The steps described in this section are required to use Salesforce Customer Data Platform data in Tableau Server.

### Step 1: Set up the connector

1. Download the latest Salesforce Customer Data Platform connector (Salesforce\_CDP.taco file) from the [Tableau Exchange Connectors](https://extensiongallery.tableau.com/products/270) site.
2. Move the.taco file to the Tableau connector folder:

- Windows: `C:\Users[Windows User]\Documents\My Tableau Repository\Connectors`
- Linux: `/opt/tableau/connectors` OR `/var/opt/tableau_server/data/tabsvc/vizqlserver/Connectors/`

1. Restart Tableau Server.

### Step 2: Install the Customer Data Platform JDBC driver

**Note:** Tableau version 2023.1 for Server is only compatible with JDBC driver version 18 and above.

1. Download the latest JDBC driver (Salesforce-CDP-jdbc-\[version\].jar file) from the Salesforce CDP GitHub site: [https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. Move the downloaded Salesforce-CDP-jdbc-\[version\].jar file to the following location:

- Windows: `C:\Program Files\Tableau\Drivers`
- Linux: `/opt/tableau/tableau_driver/jdbc`

### Step 3: Create a Salesforce connected app

> [!WARNING]
> 
> **Important:** Starting in the Spring ’26 release of Salesforce, connected app creation is restricted. You can continue to use existing connected apps during and after Spring ’26 but using external client apps are strongly recommended. For more information, see the following in the Salesforce Help: [New connected apps can no longer be created in Spring ’26](https://help.salesforce.com/s/articleView?id=005228017), [Create an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) and [Connected App to External Client App Migration.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

After creating the API scopes, create a connected app. For general steps, see [Configure Basic Connected App Settings](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5) in the Salesforce Help. Alternatively, follow the steps described below to handle OAuth delegation from Tableau Server.

1. Sign in to your Salesforce Customer Data Platform account as an admin, click your username in the upper right and then select Setup.
2. In the left navigation pane, under Apps, search for “External Client Apps” and then select External Client App Settings.
3. Click New Connected App.
4. In Basic Information, give your connected app a name (for example, Example.com), tab through the API field so it self-populates in the correct format, and enter a contact email address for the app.
5. In the API \[Enable OAuth Settings\] section, select Enable OAuth Settings, and then do the following:
    
    1. In the new OAuth settings that appear, for Callback URL, type the fully qualified domain name (FQDN) of your Tableau Server, using the `https` protocol, and append the following text to the URL: `/auth/add_oauth_token`.
        
        For example: `https://example.com/auth/add_oauth_token`
    2. Move the following items from Available OAuth Scopes to Selected OAuth Scopes:
        
        - Manage user data via APIs (api)
        - Perform requests on your behalf at any time (refresh\_token, offline\_access)
        - Manage Customer Data Cloud profile data (cdp\_profile\_api)
        - Perform ANSI SQL queries on Customer Data Platform data (cdp\_query\_api)
6. When finished, click Save.
7. Go to your App Manager list, navigate to your connected app, click on the drop-down arrow and then select Manage.

After you save the app, the API (Enable OAuth Settings) section is populated with the following IDs that you'll use to configure Tableau Server:

- Consumer Key
- Consumer Secret
- Callback URL
    
    **Note:** Save your Consumer Key, Secret, and Callback URL for use later.

## Use OAuth with the Customer Data Platform

Consider configuring a custom OAuth client to 1) override an OAuth client if configured for the server or 2) enable support for securely connecting to data that requires unique OAuth clients.

After the connected app is created in Salesforce and you have the Consumer Key, Consumer Secret, and the Callback URL, you can configure Tableau Server for the Customer Data Platform OAuth connections. To get started, gather the following information.

- **Consumer Key:** The Consumer Key, also known as the client ID in Tableau, is generated from the procedure at the end of Step 4. Use this value for `[your_consumer_key]` in the following tsm command.
- **Consumer Secret:** The Consumer Secret, also known as the client secret in Tableau, is generated from the procedure at the end of Step 4. Use this value for `[your_consumer_secret]` in the following tsm command.
- **Callback URL:** The Callback URL, also know as the redirect URL in Tableau, is your Tableau Server URL `https://example.com` and "`/auth/add_oauth_token`" appended to it. Use this value for `[your_callback_url]` in the following tsm command.
- **Configuration ID:** The value for the `oauth.config.id` parameter you use in the following tsm: `customer_360_audience`

##### Use TSM Commands for OAuth Setup

Run the following tsm commands to configure OAuth.

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}]" --force-keys`

`tsm pending-changes apply`

##### Setting multiple connectors

If you have multiple connectors to set, you must include all of them in a single command. For example: 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"custom_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}, {\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Step 1: Register OAuth client ID and client secret

Complete the following procedure to register the custom OAuth client to your site.

1. Sign in to Tableau Server using your site admin credentials and navigate to the **Settings** page.
2. Under **OAuth Clients Registry**, select the **Add OAuth Client** button.
3. For **Connection Type**, select Customer Data Platform.
4. For OAuth Provider, select **Custom IDP**.
5. Enter the **Client ID**.
6. Enter the **Client Secret**.
7. Enter the **Redirect URL**.
8. For Choose OAuth Config File, select the **Choose a file** button to upload the config file.
9. Select the **Add OAuth Client** button to complete the registration process.
10. Select the Save button at the bottom or top of the Settings page to save changes.

### Step 2: Validate and update saved credentials

To help ensure uninterrupted data access, you (and your site users) must delete any previous saved credentials and add them again.

1. Navigate to your My Account Settings page.
2. Under **Saved Credentials for Data Sources**, select **Delete** next to the existing saved credentials.
3. Next to the same connector, select **Add**.
4. Follow the prompts to connect to the Customer Data Platform connector.
5. Select **Save**.

### Step 3: Notify users to update their saved credentials

Make sure you notify your site users to update their saved credentials for the Customer Data Platform connector. Site users can use the procedure described in Manage Saved Credentials for Data Connections to update their saved credentials.

##### See also

- Salesforce Help: [Set Up Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_GB)
- Salesforce Help: [Enable Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_GB)
- Salesforce Help: [Using Customer Data Platform Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_GB)