---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 646f54198dd26f691af935bad0967871d9ecf9a6a81e3520267bb67ae9042f7b
title: Manage MCP Servers with Salesforce CLI (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-mcp.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-mcp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65fcc25d11fa729e16032883cdc190e1f5e2de5421d4a4999fd4500e364c1bf8
products:
  - Agentforce
---
# Manage MCP Servers with Salesforce CLI (Developer Preview)

Use Salesforce Model Context Protocol (MCP) solutions to access Salesforce features and services through AI applications.

Building custom integrations between AI applications and enterprise platforms takes significant effort. MCP eliminates this complexity by providing an open standard that lets AI applications securely interact with external systems and services through prebuilt connections. Use these ready-made MCP servers to connect your AI applications to Salesforce, Heroku, and MuleSoft features and services.

## Salesforce CLI agent mcp Commands

Use Salesforce CLI commands to manage server registrations in the API Catalog. The API Catalog is the centralized Setup hub for creating and managing Salesforce-Hosted MCP Servers.

**note:** These commands are available as a developer preview. The commands aren't generally available until Salesforce announces their general availability in documentation, press releases, or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands.

| Command                                               | Description                                                                           |
| :---------------------------------------------------- | :------------------------------------------------------------------------------------ |
| [`agent mcp asset list`](#agent-mcp-asset-list)       | List the assets (tools, prompts, and resources) for an MCP server in the API Catalog. |
| [`agent mcp asset replace`](#agent-mcp-asset-replace) | Replace the asset set of an MCP server in the API Catalog.                            |
| [`agent mcp create`](#agent-mcp-create)               | Create an MCP server in the API Catalog.                                              |
| [`agent mcp delete`](#agent-mcp-delete)               | Delete an MCP server from the API Catalog.                                            |
| [`agent mcp fetch`](#agent-mcp-fetch)                 | Fetch the live assets (tools, prompts, resources) advertised by an MCP server.        |
| [`agent mcp get`](#agent-mcp-get)                     | Get a single MCP server registered in the API Catalog.                                |
| [`agent mcp list`](#agent-mcp-list)                   | List the MCP servers registered in the API Catalog.                                   |
| [`agent mcp update`](#agent-mcp-update)               | Update an MCP server registered in the API Catalog.                                   |

## agent mcp asset list

List the assets (tools, prompts, and resources) that an MCP server has in the API Catalog. For each asset, the output shows its type (`MCP_TOOL`, `MCP_PROMPT`, or `MCP_RESOURCE`), whether it's active, and whether you can use it as an agent action. Use this command to review the current asset set before you change it with [`agent mcp asset replace`](#agent-mcp-asset-replace).

```bash
sf agent mcp asset list --target-org myOrg --mcp-server-id 0XSxx0000000001 --json
```

| Flag              | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `--target-org`    | Username or alias of the org that contains the MCP server. |
| `--mcp-server-id` | ID of the MCP server whose assets you want to list.        |
| `--json`          | Return the output as JSON.                                 |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_asset_list.html).

## agent mcp asset replace

Replace the entire asset set of an MCP server in the API Catalog. The replacement is total, so any existing asset that you leave out is deleted. Run [`agent mcp asset list`](#agent-mcp-asset-list) or [`agent mcp fetch`](#agent-mcp-fetch) first, and start from that output.

The JSON can be an array of assets or an object with an `assets` array. Each asset can include `id`, `name`, `label`, `description`, `active`, and `kind`.

```bash
sf agent mcp asset replace --mcp-server-id 0XSxx0000000001 --assets-file ./assets.json --target-org myOrg
```

| Flag              | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `--mcp-server-id` | ID of the MCP server whose assets you're replacing.        |
| `--assets-file`   | Path to a JSON file that contains the new asset set.       |
| `--target-org`    | Username or alias of the org that contains the MCP server. |

Instead of `--assets-file`, you can pass the JSON inline with `--assets`, or read it from stdin with `--assets -`. You can't use `--assets` and `--assets-file` together.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_asset_replace.html).

## agent mcp create

Register an external MCP server in the API Catalog. The command also discovers the server's tools, prompts, and resources. If the server requires OAuth, you also provide the identity provider, client ID, client secret, and scope.

This example registers a server that requires OAuth and reads the client secret from stdin:

```bash
cat secret.txt | sf agent mcp create --name myServer --server-url https://mcp.example.com --auth-type OAUTH --identity-provider myIdp --client-id abc123 --client-secret - --scope "read write" --target-org myOrg
```

| Flag                  | Description                                                                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `--name`              | Unique name of the MCP server.                                                                                                                 |
| `--server-url`        | URL of the external MCP server.                                                                                                                |
| `--auth-type`         | Authorization type for connecting to the server: `OAUTH` or `NO_AUTH`. The default is `NO_AUTH`.                                               |
| `--identity-provider` | Identity provider for OAuth. Required when `--auth-type` is `OAUTH`.                                                                           |
| `--client-id`         | OAuth client ID. Required when `--auth-type` is `OAUTH`.                                                                                       |
| `--client-secret`     | OAuth client secret. Required when `--auth-type` is `OAUTH`. Pass `-` to read the secret from stdin, which keeps it out of your shell history. |
| `--scope`             | OAuth scope to request. Required when `--auth-type` is `OAUTH`.                                                                                |
| `--target-org`        | Username or alias of the org where you register the server.                                                                                    |

To register a server that doesn't require authentication, omit the OAuth flags. You can also set `--label` and `--description`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_create.html).

## agent mcp delete

Permanently remove an MCP server from the API Catalog. By default, the command asks you to confirm the deletion.

```bash
sf agent mcp delete --mcp-server-id 0XSxx0000000001 --target-org myOrg --no-prompt
```

| Flag              | Description                                                                           |
| ----------------- | ------------------------------------------------------------------------------------- |
| `--mcp-server-id` | ID of the MCP server to delete.                                                       |
| `--target-org`    | Username or alias of the org that contains the MCP server.                            |
| `--no-prompt`     | Skip the confirmation prompt and delete immediately. Use this flag in scripts and CI. |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_delete.html).

## agent mcp fetch

Query an MCP server in real time for the tools, prompts, and resources that it currently advertises. The output includes the status of each asset and whether it's activated. Use this command to refresh your view of a server before you turn its assets into agent actions.

```bash
sf agent mcp fetch --target-org myOrg --mcp-server-id 0XSxx0000000001
```

| Flag              | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `--target-org`    | Username or alias of the org that contains the MCP server. |
| `--mcp-server-id` | ID of the MCP server whose assets you want to fetch.       |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_fetch.html).

## agent mcp get

Get the details of a single MCP server in the API Catalog, including its name, label, type, status, and server URL.

```bash
sf agent mcp get --target-org myOrg --mcp-server-id 0Mx000000000001 --json
```

| Flag              | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `--target-org`    | Username or alias of the org that contains the MCP server. |
| `--mcp-server-id` | ID of the MCP server.                                      |
| `--json`          | Return the output as JSON.                                 |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_get.html).

## agent mcp list

List the MCP servers registered in the API Catalog. Use this command to find a server's ID, check its URL, or see whether it's connected.

```bash
sf agent mcp list --target-org myOrg --type EXTERNAL --status ACTIVE --json
```

| Flag           | Description                                                                |
| -------------- | -------------------------------------------------------------------------- |
| `--target-org` | Username or alias of the org to list MCP servers from.                     |
| `--type`       | Show only servers of this type. The only valid value is `EXTERNAL`.        |
| `--status`     | Show only servers with this connection status: `ACTIVE` or `DISCONNECTED`. |
| `--json`       | Return the output as JSON.                                                 |

To filter by label, use `--label`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_list.html).

## agent mcp update

Change the settings of an MCP server that's registered in the API Catalog. Settings that you don't specify stay the same, but you must specify at least one. You can update the label, description, server URL, and authorization setup.

This example changes the server URL and switches the server to OAuth:

```bash
cat secret.txt | sf agent mcp update --mcp-server-id 0XSxx0000000001 --server-url https://mcp.example.com --auth-type OAUTH --identity-provider MyIdp --client-id abc --client-secret - --scope "read write" --target-org myOrg
```

| Flag                  | Description                                                                                          |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| `--mcp-server-id`     | ID of the MCP server to update.                                                                      |
| `--server-url`        | New URL for the MCP server.                                                                          |
| `--auth-type`         | Authorization type: `OAUTH` or `NO_AUTH`.                                                            |
| `--identity-provider` | Identity provider for OAuth. Required when `--auth-type` is `OAUTH`.                                 |
| `--client-id`         | OAuth client ID. Required when `--auth-type` is `OAUTH`.                                             |
| `--client-secret`     | OAuth client secret. Required when `--auth-type` is `OAUTH`. Pass `-` to read the secret from stdin. |
| `--scope`             | OAuth scope. Required when `--auth-type` is `OAUTH`.                                                 |
| `--target-org`        | Username or alias of the org that contains the MCP server.                                           |

To change only the display text, use `--label` and `--description`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_update.html).

## See Also

- [_modelcontextprotocol.io_: Model Context Protocol (MCP)](https://modelcontextprotocol.io/introduction)
- [_Salesforce Help_: Manage Salesforce Hosted MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_salesforce_hosted_mcp_servers.htm&type=5)
- [MCP Solutions for Developers](https://developer.salesforce.com/docs/ai/mcp.md)
- [_Salesforce CLI Command Reference_: agent Commands](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent.html)
