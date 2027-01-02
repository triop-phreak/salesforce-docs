---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba171845e636ea0d02664442a038fd2b35c4ccb2ca0dbf3924a5adc65b083e1e
title: Find Your Server URL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/client-connection/server-urls.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/server-urls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5db3fbaf552dc876e9d6af72eac6efca608ad507fbbad5b14e3eff8c45c9a5a
products:
  - Salesforce Platform
---
# Find Your Server URL

Each MCP client connects to a Salesforce Hosted MCP Server through a server URL. The URL format depends on your org type and on whether you connect through your org's My Domain.

## Build the Server URL

A server URL has three parts: the base URL, an org-type segment, and the server name.

The server name always includes its prefix:

- Standard servers use the `platform/` prefix, for example, `platform/sobject-all`.
- Custom servers use the `custom/` prefix, for example, `custom/myserver`.

> **Note:** Don't drop the prefix. A URL such as `https://api.salesforce.com/platform/mcp/v1/sobject-all` doesn't work. Use `https://api.salesforce.com/platform/mcp/v1/platform/sobject-all`.

For the server names that are available in your org, see the Standard Servers reference and [Build Custom MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/custom-servers/custom-servers.md).

## Choose a URL Format

For convenience, you can use the standard format. If your org blocks logins from `login.salesforce.com` or `test.salesforce.com`, use the My Domain URL format instead.

| Org Type          | Standard Format                                                    | My Domain Format                                                                                      |
| ----------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Production        | `https://api.salesforce.com/platform/mcp/v1/<SERVER-NAME>`         | `https://api.salesforce.com/platform/mcp/v1/d/<MY-DOMAIN-NAME>/<SERVER-NAME>`                         |
| Developer Edition | `https://api.salesforce.com/platform/mcp/v1/<SERVER-NAME>`         | `https://api.salesforce.com/platform/mcp/v1/d/<MY-DOMAIN-NAME>/develop/<SERVER-NAME>`                 |
| Sandbox           | `https://api.salesforce.com/platform/mcp/v1/sandbox/<SERVER-NAME>` | `https://api.salesforce.com/platform/mcp/v1/d/<MY-DOMAIN-NAME>--<SANDBOX-NAME>/sandbox/<SERVER-NAME>` |
| Scratch           | `https://api.salesforce.com/platform/mcp/v1/sandbox/<SERVER-NAME>` | `https://api.salesforce.com/platform/mcp/v1/d/<MY-DOMAIN-NAME>/scratch/<SERVER-NAME>`                 |

The My Domain format always includes `/d/` before your My Domain name.

## Find Your My Domain Name

1. From Setup, in the Quick Find box, enter **My Domain**, and then select **My Domain**.
2. Copy the value in **My Domain Name**.

In a sandbox, **My Domain Name** shows only your My Domain name, such as `mycompany`. In the server URL, add two hyphens and the sandbox name after it, for example, `mycompany--uat`.

## Review Examples

These examples use the `platform/sobject-all` server.

| Org Type          | My Domain Name     | Server URL                                                                                   |
| ----------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| Production        | Not used           | `https://api.salesforce.com/platform/mcp/v1/platform/sobject-all`                            |
| Production        | `mycompany`        | `https://api.salesforce.com/platform/mcp/v1/d/mycompany/platform/sobject-all`                |
| Developer Edition | `mycompany-dev-ed` | `https://api.salesforce.com/platform/mcp/v1/d/mycompany-dev-ed/develop/platform/sobject-all` |
| Sandbox           | Not used           | `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/sobject-all`                    |
| Sandbox (`uat`)   | `mycompany`        | `https://api.salesforce.com/platform/mcp/v1/d/mycompany--uat/sandbox/platform/sobject-all`   |
| Scratch           | `mycompany-dev-ed` | `https://api.salesforce.com/platform/mcp/v1/d/mycompany-dev-ed/scratch/platform/sobject-all` |

## Next Steps

Add the server URL to your MCP client. See [Connecting an MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.md).
