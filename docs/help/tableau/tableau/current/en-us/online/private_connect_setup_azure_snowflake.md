---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d375726eed60c601d26432075f75a9eee90a709d932532f147d72cd130af0e2
title: Outbound Private Connect for Snowflake on Azure
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect_setup_azure_snowflake.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect_setup_azure_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edca063325b387c7d8b8ef16df17f0dd95739a8fadb98eb568f06a4960fff263
description: Set up a private connection for Snowflake on Azure in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Snowflake on Azure

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/current/online/en-us/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Set Up: Tableau Cloud](https://help.tableau.com/current/online/en-us/private_connect_setup_tableau_cloud.htm).

Note: If you are migrating from Tableau Bridge, make sure the connection address isn't inside any Tableau Bridge domains that you have added to your tenant. Otherwise, you may run into routing issues. For more information, see [Remove Bridge domains](https://help.tableau.com/current/online/en-us/private_connect_migrate_from_bridge.htm#Remove).

A private connection to Snowflake on Azure has two parts, and TCM shows a status for each:

- **Account**. The route for queries and other traffic to your Snowflake account.
- **Internal stage**. The route for large query results, which Snowflake stores in Azure Blob Storage. Without this route, large queries fail.

The private connection is Ready only when both parts are ready. You can turn off the internal stage configuration when you create the private connection, in which case only the account route applies.

## Prerequisites

- Your Snowflake account is hosted on Azure.
- Your Snowflake edition is Business Critical Edition.
- Your Snowflake account has at least one warehouse.
- You have access to a Snowflake account administrator user to run the Snowflake [SYSTEM$GET\_PRIVATELINK\_CONFIG function](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) and the Snowflake SYSTEM$AUTHORIZE\_STAGE\_PRIVATELINK\_ACCESS function.
- If you use OAuth, use an external OAuth provider instead of Snowflake OAuth. For more information, see [External OAuth for Snowflake.](https://help.tableau.com/current/pro/desktop/en-us/snowflake_oauth_idp.htm)

## Tableau Cloud information for the data provider

After you create the private connection, Tableau Cloud creates a private endpoint for the account and, if you enabled the internal stage, another for the internal stage. Snowflake automatically approves the account endpoint. You must authorize the internal stage endpoint in Snowflake. See [Authorize the internal stage endpoint in Snowflake](#authorize-stage). Tableau Cloud owns the private endpoints and their DNS, so you don't need to change DNS settings.

## Data provider information for Tableau Cloud

As a Snowflake account administrator, run the [SYSTEM$GET\_PRIVATELINK\_CONFIG function](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config):

`SELECT SYSTEM$GET_PRIVATELINK_CONFIG();`

Get these values from the output:

<table class="table--plain"><colgroup><col> <col> <col></colgroup><tbody><tr><td><strong>TCM field</strong></td><td><strong>Value from the function output</strong></td><td><strong>Format</strong></td></tr><tr><td><span class="uicontrol">Snowflake Account Private URL</span></td><td>privatelink-account-url</td><td><code>&lt;account_identifier&gt;.&lt;region&gt;.privatelink.snowflakecomputing.com</code></td></tr><tr><td><span class="uicontrol">Snowflake Private Link Service Alias</span></td><td>privatelink-pls-id</td><td><code>sf-pvlinksvc-&lt;azure_region&gt;.&lt;guid&gt;.&lt;azure_region&gt;.azure.privatelinkservice</code></td></tr><tr><td><span class="uicontrol">Snowflake Internal Stage URL</span></td><td>privatelink-internal-stage. Use the part of the value after the last slash (/).</td><td><code>&lt;storage_account_name&gt;.blob.core.windows.net</code></td></tr><tr><td><span class="uicontrol">Snowflake Internal Stage Resource ID</span></td><td>privatelink-internal-stage. Use the full value.</td><td><code>/subscriptions/&lt;subscription_id&gt;/resourceGroups/&lt;resource_group_name&gt;/providers/Microsoft.Storage/storageAccounts/&lt;storage_account_name&gt;</code></td></tr></tbody></table>

## Create the private connection in TCM

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Under Outbound Connections, select Create.
5. For Cloud Provider, select Azure.
6. For Data Provider, select Snowflake.
7. Select Next.
8. Enter a Name, and optionally a Description.
9. Select the Region. Select the AWS region where your Tableau Cloud site is located, because Tableau Cloud runs in AWS.
10. Under Account, enter the Snowflake Account Private URL and the Snowflake Private Link Service Alias.
11. Under Internal Stage, leave Enable configuration for Internal Stage turned on, and enter the Snowflake Internal Stage URL and the Snowflake Internal Stage Resource ID.
    
    Turn off Enable configuration for Internal Stage only if you don't want a private route for the internal stage. When you turn it off, the Snowflake Internal Stage URL and Snowflake Internal Stage Resource ID fields are hidden. Without that route, queries that return large results fail.
12. Select Create.

The new private connection is added to the table of Azure connections. For the meaning of each status, see [Outbound Private Connection Set Up: Tableau Cloud](https://help.tableau.com/current/online/en-us/private_connect_setup_tableau_cloud.htm).

## Authorize the internal stage endpoint in Snowflake

Skip this section if you turned off Enable configuration for Internal Stage.

Snowflake must authorize the private endpoint that Tableau Cloud creates for the internal stage. For more information, see [Azure private connectivity for internal stages](https://docs.snowflake.com/en/user-guide/private-internal-stages-azure) in the Snowflake documentation.

1. In TCM, find the private connection.
2. In the Actions menu (...), select Connection Details.
3. Copy the Internal Stage Private Endpoint ID. This is the ID of the private endpoint that Tableau Cloud created. It is not the same as the Snowflake Internal Stage Resource ID you entered when you created the private connection.
4. As a Snowflake account administrator, run the following, using the value you copied:
    
    `SELECT SYSTEM$AUTHORIZE_STAGE_PRIVATELINK_ACCESS('<internal_stage_private_endpoint_id>');`

## Check the status

In TCM, select Sync in the private connection's Actions menu (...) to check for updates. Provisioning can take up to 30 minutes. When the account and the internal stage (if you enabled it) are ready, the status is Ready, and you can assign the private connection to sites.