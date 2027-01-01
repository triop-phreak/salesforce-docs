---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b034988e065d7a672bf199aee4e74e71fec28772bf353289a37d847327f3dcc2
title: Create and Manage Connections for Your APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_create_connections_for_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_connections_for_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaaac13bb9ad841a67ca6a812ba2fe5dfae0ef3aeb2e6a31b9e9e9547aa9e04f
description: Create connections to authorize the use of actions you activate for MuleSoft APIs and HTTP callouts in Salesforce. You create connections for other external API sources from outside of API Catalog, and then you can view the connections from the catalog.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create and Manage Connections for Your APIs

Create connections to authorize the use of actions you activate for MuleSoft APIs and HTTP callouts in Salesforce. You create connections for other external API sources from outside of API Catalog, and then you can view the connections from the catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60322e70">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60322e70 ">To access API Catalog:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60322e70 ">
                <p>Available to Salesforce admins by default.</p>
                <p style="margin-bottom:0;">For other users, View Setup</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60322e70 ">To create or edit a connection:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60322e70 ">Customize Application</td>
            </tr>
          </tbody>
        </table>

Create connections before you activate an action for your APIs. If a MuleSoft API doesn't have a connection yet, when you activate actions for the API, you're led through the create connection process.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important After you create connections for MuleSoft APIs that have custom authentication protocols, complete the configuration and verify external credentials in Salesforce Security. Examples of these protocols are Basic, JSON Web Token (JWT), OAuth 2.0, and client ID through a third-party identity provider.

1. In Salesforce, from Setup, in the Quick Find box, enter API Catalog, and then select API Catalog.
2. Select the MuleSoft API that you want to activate actions for.
3. To create the connection and activate actions, click **Activate Actions**.
4. Select the API version.
5. To customize the default connection label and name, overtype them.
6. Enter a description.
7. Select a destination URL (API instance) to use as the managed named credential for this connection to Salesforce. If you can’t access a destination that you select, ask your Anypoint Platform admin to approve the access and check the status again. Select an SLA tier if needed. See [_MuleSoft Documentation_: Client Applications, Contracts, and Credentials](https://docs.mulesoft.com/api-manager/latest/api-contracts-landing-page).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note There can be only one connection per destination URL.
8. Click **Create and Continue**.
    
    For APIs that use client ID enforcement through MuleSoft, the connection configuration is created automatically, including external credentials, named credentials, external services, and permission sets.
    
    For APIs using external or custom authentication protocols, API Catalog creates the named credential and sets the connection’s **Authentication Status** to Custom. After you complete the connection, verify your connection credentials and finish configuring them as needed. See [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&language=en_US).
    
    The first connection that you create is automatically set as the default connection. To use a different connection in your automations, set it as the default connection.
    
    You can’t go back to update the connection immediately, but you can after you complete the activate action process. After you create the connection, you can update only the connection label and description. To use a different destination URL, create another connection for the API version using the new destination URL.
    
    Make sure to assign user permissions for the connections that you create to avoid permission errors when you run the API actions.
    
    Continue with activating actions for the API. See [Activate Invocable Actions for APIs](https://help.salesforce.com/s/articleView?id=platform.api_catalog_activate_invocable_actions.htm&release=264.0.0&type=5 "Activate invocable actions for APIs. You can then use activated actions in your automations, such as those in flows, agents, and Apex code. You can activate actions by using API Catalog for MuleSoft, Heroku, and Apex REST APIs.").

## Create Multiple Connections for a MuleSoft API

If a MuleSoft API has multiple destination URLs (API instances), you can create multiple connections for the API. However, you can have only one active connection at a time for each destination URL.

1. In Salesforce, from Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
2. Select the API that you want to create a connection for.
3. Click **New Connection**.
4. Select the API version.
5. To customize the default connection label and name, which default to the API name and version, overtype the label and name.
6. Enter a description.
7. Select a destination URL (API instance) to use as the managed named credential for this connection to Salesforce. If you can’t access a destination URL that you select, ask your Anypoint Platform admin to approve the access and check the status again. Select an SLA tier if needed. See [_MuleSoft Documentation_: Client Applications, Contracts, and Credentials](https://docs.mulesoft.com/api-manager/latest/api-contracts-landing-page).
8. Click **Done**.
    
    For APIs using client ID enforcement from MuleSoft, the connection configuration is created automatically, including external credentials, named credentials, external services, and permission sets.
    
    For APIs using external or custom authentication protocols, API Catalog creates the named credential and sets the connection’s **Authentication Status** to Custom. After you complete the connection, verify your connection credentials and finish configuring them as needed. See [Create or Edit an External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_external_credential.htm&language=en_US).

The first connection that you create is automatically set as the default. To use a different connection in your automations, set it as the default connection.

## Set Default Connections for MuleSoft APIs

Set a connection as the default connection that's used by automations that run the associated MuleSoft API's actions. The first connection you create is automatically set as the default.

1. Select the **Connections** tab for a version of a MuleSoft API.
2. For a connection you want to set as the default, select the **Set as Default** action.

## Create a Connection for an HTTP Callout

To create a connection to support an HTTP callout, create a connection without going through the activate action process.

1. In Salesforce, from Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
2. Select the API that you want to create a connection for.
3. Click **New Connection**.
4. Select the API version.
5. To customize the default connection label and name, which default to the API name and version, overtype the label and name.
6. Enter a description.
7. Select a destination URL to use as the managed named credential for this connection to Salesforce. API Catalog lists only active destination URLs, which are managed in Anypoint API Manager.
8. Click **Done**.
    
    Connection configuration is created automatically, including external credentials, named credentials, external services, and permission sets.

## Assign User Permissions for the Connections

After you create the connection, give specific Salesforce users access to the activated actions so that they can use them in their Salesforce automations. You're prompted to assign permissions for API connections as part of the create connections process. If you skip that step, you can assign the permissions later. To avoid permission errors, assign permissions before you try to use the associated API actions.

1. In Salesforce, from Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
2. Select the API to set connection permissions for.
3. If Permission Status is Not Assigned for that API or you want to update the permission assignment, click **Assign**.
    
    The Permission Set page for the API opens.
4. Manage and add assignments for users according to your organization's standards. For details, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

## Edit Connections

You can update the label or description for connections.

1. In Salesforce, from Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
2. Select the API version to modify.
3. On the **Connections** tab, click **Edit**.
4. Update the connection label or description.

To use a different destination URL, create another connection for the API version using the new destination URL.

## Delete Connections

Delete unused, non-default connections.

1. In Salesforce, from Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
2. Select the API that has the connection to delete.
3. On the **Connections** tab, select a connection that's not set as the default and click **Delete**.
    
    To delete a connection that's set as the default, set a different connection as the default and then delete the non-default connection. See [Create and Manage Connections for Your APIs](https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_connections_for_apis.htm&release=264.0.0&type=5 "Create connections to authorize the use of actions you activate for MuleSoft APIs and HTTP callouts in Salesforce. You create connections for other external API sources from outside of API Catalog, and then you can view the connections from the catalog.").

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [System Limits](https://help.salesforce.com/s/articleView?id=platform.external_services_schema_def_limits.htm&language=en_US)
- [Manage External Services](https://help.salesforce.com/s/articleView?id=platform.external_services_view_edit.htm&language=en_US)
- [_MuleSoft Documentation_: Managing API Instances](https://docs.mulesoft.com/api-manager/latest/api-instance-landing-page)