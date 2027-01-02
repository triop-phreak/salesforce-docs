---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a6e34469123cf2606d4b59612a56985195719526536d6d7041d1283bd7bce46
title: agent mcp create (Developer Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_mcp_create.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_mcp_create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f395280f084e7983728f28ff6501b9c8302de5bb1d476f3a44876bc348dd25b8
products:
  - Salesforce Platform
---


# agent mcp create (Developer Preview)

Create an MCP server in the API Catalog.

**note:** This command is available as a developer preview. The command isn't generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don't implement functionality developed with these commands or tools.

## Description for agent mcp create

Registers an external Model Context Protocol (MCP) server with the API Catalog and discovers its assets (tools, prompts, and resources). Provide the server URL and, when the server requires it, OAuth authorization details. When the authorization type is OAUTH you must supply the identity provider, client ID, client secret, and scope.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--auth-type` | N/A | **Type:** Value<br>**Valid Values:** `OAUTH`, `NO_AUTH`<br>**Default value:** `NO_AUTH`<br><br>Authorization type to use when connecting to the MCP server. |
| `--client-id` | N/A | **Type:** Value<br><br>OAuth client ID. Required when auth-type is OAUTH. |
| `--client-secret` | N/A | **Type:** Value<br><br>OAuth client secret. Required when auth-type is OAUTH. Pass "-" to read it from stdin (piped) and keep it out of shell history. |
| `--description` | N/A | **Type:** Value<br><br>Description of the MCP server. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--identity-provider` | N/A | **Type:** Value<br><br>Identity provider to use for OAuth authorization. Required when auth-type is OAUTH. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--label` | N/A | **Type:** Value<br><br>Human-readable label for the MCP server. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>Unique name of the MCP server. |
| `--scope` | N/A | **Type:** Value<br><br>OAuth scope to request. Required when auth-type is OAUTH. |
| `--server-url` | N/A | **Type:** Value<br>**Required**<br><br>URL of the external MCP server. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for agent mcp create

Create an MCP server with no authentication:

```shell
sf agent mcp create --name myServer --server-url https://mcp.example.com --target-org myOrg
```

Create an MCP server that uses OAuth authentication, piping the client secret from stdin to keep it out of shell history:

```shell
cat secret.txt | sf agent mcp create --name myServer --server-url https://mcp.example.com --auth-type OAUTH --identity-provider myIdp --client-id abc123 --client-secret - --scope "read write" --target-org myOrg
```

