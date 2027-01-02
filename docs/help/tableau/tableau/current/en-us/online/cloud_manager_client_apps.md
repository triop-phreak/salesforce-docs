---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c97b1d8bbdb25841162722bcae28216df106799d8160244588e00b31ec562618
title: Register Client Apps
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/cloud_manager_client_apps.md
canonical_url: https://help.tableau.com/current/online/en-us/cloud_manager_client_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70a2275ba09459ae671e3cea97425f40b0223433248ebc4bbbce510a5cf11edc
description: Starting in December 2026 (Tableau 2027
---
[Skip to main content](#main-content)

# Register Client Apps

Starting in December 2026 (Tableau 2027.1), you can register client apps in Tableau Cloud Manager (TCM) to enable integration with external applications and Model Context Protocol (MCP) clients and servers. When you register a client app, you control which Tableau Cloud sites it can access, which REST APIs (scopes) it can use, and how long users stay authorized.

**Note:** This topic describes how to register and manage client apps using TCM. You can also register and manage client apps programmatically using the Tableau Cloud Manager (TCM) REST API. For more information, see the [Integration Methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods) in the TCM REST API Help. Client apps registered through the API appears on the Client Apps tab and can be edited and managed there.

## About client apps

A client app is an external application or MCP client that connects to Tableau on behalf of users by using OAuth. Registering a client app creates a record in TCM that defines what the app is allowed to access.

### Registration types

You can register a client app in one of two ways:

- **Pre-registration:** Enter details to generate a client ID and secret for your client app. Use your client app's configuration to supply the client ID and secret to your client app.
- **Client ID Metadata Document (CIMD):** Enter the URL where your client app hosts its metadata.

### Control client app access

What a client app can do in Tableau depends on the access settings you define when you register it. Each setting limits or allows access at a different level, so together they determine how broad or narrow the app's access is and which actions it can perform on behalf of users.

- **Tenant access:** Whether the client app can access TCM.
- **Site access:** Which sites on the tenant the client app can access.
- **Refresh token lifetime:** How long a refresh token remains valid. After that, users must re-authorize the client app.
- **API access (scopes):** Which Tableau REST APIs, Tableau Cloud Manager (TCM) REST APIs, and MCP capabilities the client app can use.

#### Your responsibilities as a cloud administrator

When you register a client app, you're responsible for how it's used in your environment. Keep the following in mind for any client app you register:

- **Verify third-party MCP clients and servers:** Register only the client apps that you trust and limit each one to the tenant, sites, and scopes it needs. This is especially important when registering MCP clients or servers.
- **Manage refresh token lifetimes:** Choose the shortest refresh token lifetime that meets your needs to avoid issues if a token is compromised.
- **API rate limits still apply:** Client apps are subject to the existing Tableau Cloud Manager (TCM) REST API and Tableau Cloud REST API rate limits in the same way as requests from another API client.

### Before you begin

Before you register a client app, consider the following:

- You must be a cloud administrator in TCM.
- For pre-registration, gather the redirect URIs that users are sent to after they authorize the client app.
- For CIMD, make sure the metadata document is hosted at an HTTPS URL.
- You can register up to 100 client apps.

## Register a client app

You can register a client app in one of two ways: pre-registration and Client ID Metadata Document (CIMD).

### Pre-register a client app

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Navigate to Settings > **Client Apps** tab.
3. Click **Register** and select **Pre-registration**.
4. On the **Client apps details** page, enter a **Name** for the client app.
5. Under **Add redirect URIs**, enter the URIs that users are redirected to after they authorize the client app. Enter one URI per line. URIs must match exactly and they can't contain an anchor (#). **Important:** A redirect URI is required to save the client app.
6. Under **Allow tenant access**, select **Allow access to TCM** to allow the client app to access Tableau Cloud Manager (TCM).
7. (Optional) Under **Allow site access**, select which sites on the tenant the client app can access:
    
    - **All current sites:** Sites created after you register the client app aren't added automatically.
    - **Selected sites only** and then select the sites.
8. Under **Set refresh token lifetime**, enter the number of days that the refresh token remains valid. After that, users must re-authorize the client app. The default is 14 days and the allowed range is 1 to 180 days. For more information, see [Refresh token lifetime](#lifetime).
9. Under **Allow API access (scopes)**, select which scopes this client app can use. Click **Select All** or **Clear All**, or expand a category to select individual scopes. Scopes that share HTTP endpoints are bundled and can't be selected individually. For more information, see [Access scopes](#scopes).
10. Save the client app.

![Image of the client app's pre-registration configuration form.](/tableau/current/en-us/online/en-us/Img/client_apps_pre.png)

### Register a client app by using CIMD

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Navigate to Settings > **Client Apps** tab.
3. Click **Register** and then select **Client ID Metadata Document (CIMD)**.
4. On the **Client apps details** page, under **Client ID Metadata Document (CIMD) URL**, enter the HTTPS URL where your client app hosts its metadata.
5. Under **Allow tenant access**, select **Allow access to TCM** to allow the client app to access Tableau Cloud Manager (TCM).
6. (Optional) Under **Allow site access**, select which sites on the tenant the client app can access:
    
    - **All current sites:** Sites created after you register the client app aren't added automatically.
    - **Selected sites only** and then select the sites.
7. Under **Set refresh token lifetime**, enter the number of days that the refresh token remains valid. After that, users must re-authorize the client app. The default is 14 days and the allowed range is 1 to 180 days. For more information, see [Refresh token lifetime](#lifetime).
8. Under **Allow API access (scopes)**, select which scopes this client app can use. Click **Select All** or **Clear All**, or expand a category to select individual scopes. Scopes that share HTTP endpoints are bundled and can't be selected individually. For more information, see [Access scopes](#scopes).
9. Save the client app.

![Image of the client app's CIMD configuration form. ](/tableau/current/en-us/online/en-us/Img/client_apps_cimd.png)

## Manage client apps

The **Client Apps** tab lists your registered client apps in a table. From the table you can see a summary of details about the registered client apps.

The table includes the following details:

- **Name:** Shows the name of the pre-registration client app or the CIMD URL.
- **Tenant access:** Shows whether tenant access is allowed.
- **Site access:** Shows the number of sites the client app can access.
- **Refresh token (days):** Shows the refresh token lifetime.
- **Allowed scopes:** Shows the number of scopes enabled through the client app.

### Additional actions

#### Edit a client app

1. From the **Actions** menu for the selected client app, click **Edit**.
2. Update the settings and then save your changes.

#### Copy the client ID or client secret (pre-registration client apps only)

1. From the **Actions** menu for the selected client app, click **Edit**.
2. Next to **Client ID** or **Client Secret**, click the copy icon (**Copy**). To view the secret, click the eye icon (**Show**). To hide it again, click **Hide**.
    
    ![Image of the client app's client ID and secret.](/tableau/current/en-us/online/en-us/Img/client_apps_id_secret.png)

#### Generate a new client secret (pre-registration client apps only)

1. From the **Actions** menu for the selected client app, click **Edit**.
2. Click **Generate New Secret**.
3. In the **Generate New Secret** dialog, click **Generate New Secret**. Generating a new secret causes the existing one to stop working in 5 days. Update your client app's configuration with the new secret to prevent authentication errors.

#### Delete a client app

1. From the **Actions** menu for the selected client app, click **Delete**.
2. In the **Delete Client App** dialog, click **Delete**. Deleting a client app permanently deletes the registration. The client app loses access to Tableau immediately.

### Refresh token lifetime

The refresh token lifetime determines how long users stay authorized before they must re-authorize the client app. When you register a client app in TCM, you specify the lifetime in days. The default is 14 days. The valid range is 1 to 180 days.

**Note:** If a refresh token lifetime (`refreshTokenTtlHours`) was set with the TCM REST API, which uses hours, the page shows the value in days when it's a whole number of days. Otherwise, it shows the value in hours.

### Access scopes

Scopes in the client app registration are organized into categories based on the APIs they cover.

When you choose a category, you automatically enable the scopes in that category. You can expand a category to select individual scopes. Scopes that share HTTP endpoints are bundled and can't be selected individually. To allow only the actions you need, see the [More scopes](#more_scopes) section below.

![](/tableau/current/en-us/online/en-us/Img/client_apps_scopes.png)

- **Tableau REST APIs:** Allow actions on site content and its resources, such as workbooks, data sources, flows, users, jobs, and tasks. The scopes listed here have been determined by Tableau as the most common or useful to allow.
- **Tableau Cloud Manager REST APIs:** Allow actions on the tenant, such as managing sites, users, authentication configurations, and activity logs.
- **MCP:** Allow Model Context Protocol (MCP) capabilities for MCP clients and servers. The MCP category includes all required MCP scopes. Choose this category when your client app is an MCP client.

A client app can use more than one category. Allow only the scopes that your client app needs.

#### More scopes

Refer to the following resources to learn more about a scope's capability. To expand access through additional scopes, you must do so programmatically.

**Tableau REST API**

For site-specific methods, go to the [Tableau REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm) Help, open the topic for an endpoint and find its scope in the properties block or scopes section. If a scope isn't listed for that endpoint, the action isn't supported.

**Tableau Cloud Manager (TCM) REST API**

For tenant-level methods, go to the [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html) Help, open the topic for an endpoint and find its scope in the properties block. If a scope isn't available for that endpoint, the action isn't supported.

**MCP**

If you're configuring scopes through the TCM REST API, you must enable the following pre-requisite scopes: `tableau:mcp_site_settings:*` and `tableau:mcp:*`.

## Troubleshoot client apps

### "Client apps limit reached" error

You can register up to 100 client apps. If you see the **Client apps limit reached** message, delete unused client apps, and then try again.