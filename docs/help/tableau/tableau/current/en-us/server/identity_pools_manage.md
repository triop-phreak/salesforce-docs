---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdec88594caf41e888699192d76350d2eb05d24fcdf3587b604cb9ebb363db63
title: Set Up and Manage Identity Pools
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/identity_pools_manage.md
canonical_url: https://help.tableau.com/current/server/en-us/identity_pools_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de96ba4b499475086741691ea587f943b7b0a1b25246b94a04390af030249445
description: Set up and manage identity pools using the Tableau REST API and server UI, respectively.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Set Up and Manage Identity Pools

To create and manage identity pools, you are required to programmatically make calls against the [Identity Pools Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods) using the Tableau REST OpenAPI. To add or manage users in an identity pool, you can use Tableau Server user interface (UI) directly or through the Tableau REST API.

The identity pools setup process is summarized in the following steps.

1. **Configure Tableau Server and establish a session**.
2. **Provision users** by setting up a new local identity store instance. **Note:** You can skip this step to use an existing local identity store or the external identity store you configured in TSM during Tableau Server setup.
3. **Set up authentication** to authenticate your users to Tableau Server using OpenID Connect (OIDC).
4. **Create an identity pool** that uses the identity store and OIDC authentication you configured.
5. **Add users to an identity pool** by using Tableau Server UI or REST API to enable users to sign in to Tableau Server.

After setup, you can [test](#test), [manage](#manage), and [troubleshoot](#troubleshoot) your identity pools.

**Note:** You can use the [Identity Pools](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/folder/12721794-b229dea8-ee9c-4fbb-80d1-7e9153c207ee) Postman collection in the Salesforce Developer's Postman workspace to learn about, develop, and test the methods described in this topic.

## Prerequisites

Before getting started with identity pools, the following requirements must be met:

- Integration with an OIDC identity provider (IdP), such as Okta, is already configured
- You are running Tableau Server 2023.1 or later
- You have performed the [identity migration](https://help.tableau.com/current/server/en-us/identity_migration.htm) - this is required for both new Tableau Server deployments and Tableau Server upgrades

## Get started

### Step 1: Configure Tableau Server and establish a session

Enabling changes associated with setting up identity pools require a one-time TSM configuration and a declaration of session and host variables.

**To configure Tableau Server**

1. Open a command prompt as an administrator on the initial node (where TSM is installed) in the cluster.
2. Run the following command:
    
    1. `tsm configuration set -k gateway.external_url -v http://<host>`
    2. `tsm pending-changes apply`
    
    For example, you can run the following commands to configure your Tableau Server, http://myco:
    
    `tsm configuration set -k gateway.external_url -v http://myco`  
    `tsm pending-changes apply`
    
    For more information, see [gateway.external\_url](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#gateway_external_url).
    
    **Note:** Beginning in version 2025.3, the specified URL is the endpoint used for single logout (SLO) if enabled.
3. (Optional) Run the following commands to add a description for the initial pool (TSM configured):
    
    1. `tsm configuration set -k wgserver.authentication.identity_pools.default_pool_description -v "<description>"`
    2. `tsm pending-changes apply`
    
    For example, you can run the following commands to add a "Sign-in for MyCo employees" description:
    
    `tsm configuration set -k wgserver.authentication.identity_pools.default_pool_description -v "Sign-in for MyCo employees"`  
    `tsm pending-changes apply`
    
    For more information, see [wgserver.authentication.identity\_pools.default\_pool\_description](https://help.tableau.com/current/server/en-us/cli_configuration-set_tsm.htm#initial_pool_description).
4. (Optional) Run the following commands to complete enabling single logout (SLO) and for the initial pool (TSM configured):
    
    `tsm authentication openid enable-slo`  
    `tsm authentication openid get-slo-redirect-url`
5. Sign in to Tableau Server as an administrator and do the following:
    
    1. Go to the browser’s developer tools and navigate to the application’s cookies.
    2. Note the workgroup\_session\_id value.
    
    For example, if working in Chrome, right-click anywhere on the Tableau Server homepage, right-click and select Inspect. Click Application from the top navigation pane and click Cookies from the left navigation pane. Under Cookies, click your Tableau Server name, like http://myco.com, and note the workgroup\_session\_id value in the center pane.
6. In the script or API developer tool you’re using to make identity pools requests using the Tableau REST OpenAPI, do the following:
    
    1. Add the workgroup\_session\_id value as a global variable.
    2. In addition, add port 80, host (your Tableau Server URL), and protocol (HTTP or HTTPS) to your global variables.
    
    For example, the following table shows the global variables necessary for your Tableau Server, http://myco.

 
| Global Variable | Value |
| --- | --- |
| Workgroup session ID | XXX\_2abcDefDwGVzPu1hCQ|FJk5Z6OroPCLEDTKkwDxaeA0YzrIY04f|ca608d3c-fc01-4e40-ae5e-9b2131e4e7xx |
| Port | 80 |
| Host | http://myco |
| Protocol | HTTP |

### Step 2: Set up an identity store

Tableau Server requires you to configure an identity store to source or provision your Tableau Server users.

When setting up an identity pool, you can use a new or existing [local identity store](https://help.tableau.com/current/server-linux/en-us/plan_identity_store.htm#local-identity-store), or you can use an [external identity store](https://help.tableau.com/current/server-linux/en-us/plan_identity_store.htm#external-identity-store), either Active Directory (AD) or Lightweight Directory Access Protocol (LDAP) if that external identity store was configured during Tableau Server setup.

**Note:** New AD or LDAP instances that are not the AD or LDAP instance you configured in TSM during Tableau Server setup (also referred to as the initial pool (TSM configured)), are not configurable with identity pools.

**To set up an identity store**

To set up a new local identity store, use the procedure below. Skip to [Step 3: Set up authentication](#step3) if you want to use an existing local identity store or the identity store you configured during Tableau Server setup.

1. Make a [Sign In](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_authentication.htm#sign_in) request to the Tableau REST API to generate a credentials token.
    
    #### Example
    
    ##### URI
    
    `POST https://myco/api/3.19/auth/signin`
2. After the credentials token is generated, add the credentials token to the header of all subsequent API requests.
3. Configure the identity store by calling the [Configure Identity Store](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_RegisterIdentityStoreTAG) endpoint using the Tableau REST API OpenAPI.
4. In the request, specify the following:
    
    1. Type. The type value is always 0 for a local identity store type. If you want to use an existing local identity store or the identity store you configured in TSM during Tableau Server setup, you don't need to set up a new local identity store instance. Instead, skip to Step 3: Set up authentication, below.
    2. Name. The name must be unique.
    3. Display name. This is optional.
    
    #### Example
    
    ##### URI
    
    https://myco/api/-/authn-service/identity-stores/
    
    ##### Request body (JSON)
    
    ```
    {
    "type": "0",
    "name": "Local identity store #1",
    "display_name": "Local identity store #1"
    }
    ```
    
    ##### Response body
    
    _None_

### Step 3: Set up authentication

You can configure OpenID Connect (OIDC) authentication method to authenticate your users.

**Note:** OIDC is currently the only authentication method configurable with identity pools, regardless of the identity store type you use with the identity pool.

**Forward proxy configuration (optional)**

If your organization uses a forward proxy server and Tableau Server is installed on Windows, you might need to configure Tableau Server to route OIDC requests to the IdP through the proxy. To configure the proxy, follow the steps described in ["OpenID Connect is not configured correctly on the server" sign-in](#proxy) after setting up authentication.

**To set up authentication**

1. After setting up an identity store, call the [Create Authentication Configuration](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_RegisterAuthConfiguration) endpoint using the Tableau REST API OpenAPI.
2. In the request, specify the following:
    
    1. Authentication type. The authentication type values is "`OIDC`".
    2. iFrame. The iFrame's default value is "`false`".
    3. The required OIDC client ID, client secret, configuration URL, ID claim, client authentication, and username claim.
        
        - The client ID, client secret is provided by your OIDC IdP.
        - The configuration URL is also provided by your IdP. The URL and can typically use the following format: `https://<idp_url>/.well-known/openid-configuration`.
        - The ID claim's default value is "`sub`". For more information, see [Changing the sub claim](https://help.tableau.com/current/server/en-us/openid_auth_requirements.htm#sub).
        - The client authentication's default value is "`CLIENT_SECRET_BASIC`".
        - The username claim's default value is "`email`". For more information, see [Default: using email claim to map users](https://help.tableau.com/current/server/en-us/openid_auth_requirements.htm#email).
        
        **About username claim**
        
        Tableau uses the username claim for identity matching purposes. If you provide identifiers when adding users to Tableau Server, the identifier is used to match the value provided in the username claim. If no identifiers are provided, Tableau defaults to the username set in Tableau Server.
        
        **Notes:**
        
        - If you intend to use this authentication configuration with an identity pool that uses AD as its identity store, make sure that the assigned user has the AD sAMAccountName value in the username claim.
        - If you intend to use this authentication configuration with an identity pool that uses LDAP as its identity store, make sure that the assigned user has the LDAP username value in the username claim.

#### Example

##### URI

https://myco/api/-/authn-service/auth-configurations/

##### Request body (JSON)

```
{
"auth_type": "OIDC",
"iframed_idp_enabled": true,
"oidc": {
	"client_id": "Xxx1hotzhjv4tyCd08",
	"client_secret": "XxXd2NCxY-BiLu_zcIwr2lJZLziT_7sw9Fi6XX3",
	"config_url": "https://admin.okta.com/.well-known/openid-configuration",
	"custom_scope": "",
	"id_claim": "sub",
	"username_claim": "email",
	"client_authentication": "CLIENT_SECRET_BASIC",
	"essential_acr_values": "",
	"voluntary_acr_values": "",
	"prompt": "login,consent",
	"connection_timeout": 100,
	"read_timeout": 100,
	"ignore_domain": false,
	"ignore_jwk": false
	}
}
```

##### Response body

_None_

### Step 4: Create an identity pool

Depending on the identity store that you configured during Tableau Server setup, the identity pool you create can have only one of the following identity store and authentication method combinations:

- AD identity store + OIDC authentication
- LDAP identity store + OIDC authentication
- Local identity store + OIDC authentication

The first two combinations require that the initial pool (TSM configured) is configured to use AD or LDAP.

**To create an identity pool**

The procedure described below creates an identity pool with last combination, "local identity store + OIDC authentication".

1. After configuring OIDC authentication, call the [Create Identity Pool](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_RegisterIdentityPool) endpoint using the Tableau REST API OpenAPI.
2. In the request, specify the following:
    
    1. Name and description for the identity pool. Both the identity pool name and description are visible to all users on the Tableau Server landing page.
    2. Identity store instance ID and authentication type instance ID.
        
        **Notes:**
        
        - To get the identity store instance ID and authentication type instance ID, you can call the [List Identity Stores](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_ListIdentityStoresTAG) and [List Authentication Configurations](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_ListAuthConfigurations) endpoints.
        - If you want to create an identity pool that uses the identity store you configured in TSM during Tableau Server setup, the identity store instance value is always `'1'`.
    
    #### Example
    
    ##### URI
    
    https://myco/api/-/authn-service/identity-pools/
    
    ##### Request body (JSON)
    
    ```
    {
    "name": "MyCo contractors",
    "identity_store_instance": "2",
    "auth_type_instance": "0",
    "is_enabled": true,
    "description": "Sign-in for MyCo contractors"
    }
    ```
    
    #### Example response body
    
    _None_
3. After creating the identity pool, go to your IdP configurations and set the sign-in redirect URI to `http://<host>/authn-service/authenticate/oidc/<identity_pool_id>/login.`
    
    For example, `http://myco/authn-service/authenticate/oidc/XXtgfe21-74d2-3h78-bdg6-g2g6h1234567/login`
    
    **Note:** To get the identity pool ID, you can call the [List Identity Pools](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_ListIdentityPools) endpoint.

**Notes:**

- You can create as many identity pools as your organization needs.
- Other identity store types and authentication methods are supported by the initial pool (TSM) configured. For more information, see [Authentication](https://help.tableau.com/current/server/en-us/security_auth.htm).

### Step 5: Add users to identity pool

You can use Tableau Server directly to add users to an identity pool. Users must belong to the initial pool (TSM configured) or be added to an identity pool to sign in to Tableau Server. When adding users to an identity pool, your workflow can change depending on the identity store that was configured with the identity pool.

**To add users**

The procedure below describes how to add users to an identity through the Tableau Server UI. However, you can add users to an identity pool using the Tableau REST API by calling the [Add User to Identity Pool](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_identity_pools.htm#add_user_to_idpool) endpoint.

1. Sign in to Tableau Server UI as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server).
3. Click the Add Users button, and select Create new user or Import users from file.
    
    For **Create new user**:
    
    1. Select the identity pool you want to add the new user to, and then click Next.
        
        1. If you selected an identity pool that’s configured with an AD or LDAP identity store, enter usernames, assign site membership, and site roles. When finished, click the Import Users button.
        2. If you selected an identity pool that’s configured with a local identity store, enter the username. The dialog box expands so that you can add a display name, an identifier (in most cases), email address, and set site and site roles. When finished, click the Create User button.
            
            For more information about usernames and how to assign site membership and site roles, see [Set Users’ Site Roles](https://help.tableau.com/current/server/en-us/users_site_roles.htm).
            
            **About usernames and identifiers in Tableau**
            
            A username is the information that represents the system user. An identifier is used to supplement the username information and can be used by external identity stores as alternatives to usernames.
            
            In Tableau, a username is an immutable value that is used to sign in to Tableau and identifiers are mutable values used in Tableau’s identity structure as a way to match users to their usernames. Identifiers enable Tableau to be more flexible because they can deviate from the username. If there are changes to the username in the external identity store, Tableau Server administrators can update the identifier to ensure users are matched to the correct usernames.
            
            When you add an existing user to an identity pool, you might expect the ability to set an identifier. For example, if an existing user belongs to an identity pool configured with a local identity store and you want to add them to an identity pool configured with an AD identity store, we ask you to provide the username to search for identifiers associated with that user. On the other hand, if an existing user belongs to an identity pool configured with an AD identity store and you want to add them to an identity pool configured with a local identity store, we ask you to provide an optional identifier. An exception to this is if you want to add a user to the initial pool (TSM configured) that's configured with a local identity store and local authentication. You will be unable to set an identifier for that user.
    
    For **Import users from file**:
    
    1. Upload a .csv file that contains the following columns in the order listed:
        
        `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`
        
        **Note:** Username and password are the only required columns. However, if you don’t specify the identity pool name, the user will be added to the initial pool (TSM configured). For more information, see [CSV Import File Guidelines](https://help.tableau.com/current/server/en-us/csvguidelines.htm).
        
        For example, suppose you want to add Henry Wilson and Fred Suzuki to the General Contractors identity pool. Your .csv might contain the following values:
        
        `henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors,hwilson`  
        `freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors,fsuzuki`

**Note:** When one or more identity pools are created, the Tableau Server landing page updates to include sign-in options for users that are members of those identity pools. For more information, see [Provision and Authenticate Users Using Identity Pools](https://help.tableau.com/current/server/en-us/identity_pools.htm).

## Test identity pools

After setting up an identity pool, we recommend you test it by signing out of Tableau Server and signing in again as a user that belongs to the identity pool. Make sure you complete the sign in process to ensure that OIDC authentication was configured correctly.

**Note:** If you've configured an optional description for the initial pool (TSM configured) in [Step 1: Configure Tableau Server and establish a session](#step1) or have a [Server Settings (General and Customization)](https://help.tableau.com/current/server/en-us/maintenance_set.htm) note for Tableau Server, we suggest that the description is specific to users who sign in using the initial pool (TSM configured) and the Sign In Customization note applies to all users who sign in to Tableau Server.

## Manage identity pools

You can manage the users in identity pools from both the server-level and site-level Users page. On the Users page, you can see which identity pools users belong to and summary details about the identity pool.

For all other identity pools management tasks, including updating an authentication configuration or identity pool and deleting a local identity store or identity pool, use the Tableau REST API OpenAPI described in the [Identity Pools Methods](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Identity-Pools-Methods).

## Troubleshoot identity pools

### Limitations of identity pools

Identity pools are available with Tableau Server only.

**Note:** Identity pools are currently available for server-level configuration only. Identity pools can’t be scoped to a site.

### Tableau Server landing page shows IdP errors

On the Tableau Server landing page, below the primary sign-in option, an IdP-related error message might display next to an identity pool sign-in option. This OIDC authentication-related issue can occur when one or both of the following are true: 1) Tableau Server hasn’t been configured to send an external URL to the IdP and 2) the global variables haven’t been declared.

To resolve this issue, make sure you complete the procedure described in [Step 1: Configure Tableau Server and establish a session](#step1) above.

### Tableau Server landing page is not showing identity pools

If the identity pools capability is disabled, you can enable it again using the following TSM commands:

tsm configuration set -k features.IdentityPools -v true

tsm configuration set -k features.NewIdentityMode -v true

tsm configuration set -k wgserver.authentication.legacy\_identity\_mode.enabled -v false

tsm pending-changes apply

**Note:** Running these commands causes Tableau Server to restart.

## "OpenID Connect is not configured correctly on the server" sign-in

When users sign in to Tableau Server, they see the following error:

_"OpenID Connect is not configured correctly on the server. For help, contact your Tableau Server administrator."_

If your organization uses a forward proxy server and Tableau Server is installed on Windows, you might need to configure Tableau Server to route OIDC requests to the IdP through the proxy. To resolve this issue, configure the proxy settings for Tableau Server using TSM.

1. Open a command prompt as an administrator on the initial node (where TSM is installed) in the cluster.
2. Run the following command to enable proxies:
    
    1. `tsm configuration set -k tomcat.useSystemProxies -v true`
3. Run the following commands to set the proxy host and port, and restart Tableau Server:
    
    1. `tsm configuration set -k tomcat.http.proxyHost -v <proxy_host>`
    2. `tsm configuration set -k tomcat.http.proxyPort -v <proxy_port>`
    3. `tsm pending-changes apply`
    
    **Notes:**
    
    - Replace `<proxy_host>` and `<proxy_port>` with the proxy information for your environment. Do not include "http://" in `<proxy_host>`.
    - For HTTPS proxies, you can use `tomcat.https.proxyHost` and `tomcat.https.proxyPort` key-value pairs instead.