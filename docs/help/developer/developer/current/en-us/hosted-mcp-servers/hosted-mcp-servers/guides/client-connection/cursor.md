---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 439a96b7cda26280e2b310ea2c8bbfb91b015714e767136274efde7e15a87744
title: Configure Cursor (Developer Mode)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/client-connection/cursor.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/cursor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7adf3ddd328de9af5168a1b399461bf27315b8d6e860f4876b7cd11fe43c41b9
products:
  - Salesforce Platform
---
# Configure Cursor (Developer Mode)

Cursor is an AI-driven code editor that supports MCP.



> **Note:** Recent versions of Cursor use the OAuth callback URL `http://localhost:8787/callback`. Some versions use `cursor://anysphere.cursor-mcp/oauth/callback` instead. When you register your agent, enter this URL in the **Redirect URL** field. If you can enter more than one, enter both.

## Setup Steps

1. Select **Cursor | Settings | Cursor Settings | Tools & MCP**.

2. Click **New MCP Server**. This creates a file called `mcp.json`.

3. Replace the contents of the `mcp.json` file with this code:

   ```json
   {
     "mcpServers": {
       "Salesforce": {
         "url": "https://api.salesforce.com/platform/mcp/v1/<SERVER-NAME>",
         "auth": {
           "CLIENT_ID": "CONSUMER-KEY"
         }
       }
     }
   }
   ```

   **Server URL format:**

   - For **All production orgs**: `https://api.salesforce.com/platform/mcp/v1/<SERVER-NAME>`
   - For **sandbox or scratch orgs**: `https://api.salesforce.com/platform/mcp/v1/sandbox/<SERVER-NAME>`

   If your org blocks logins from `login.salesforce.com` or `test.salesforce.com`, use the My Domain URL format instead. See [Find Your Server URL](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/server-urls.md).

   **Example:** To use the `platform/sobject-all` server in a scratch org:

   ```
   https://api.salesforce.com/platform/mcp/v1/sandbox/platform/sobject-all
   ```

4. Replace placeholder values in the `mcp.json` file:
   - Replace `<SERVER-NAME>` with a server name from the list of available servers (e.g., `platform/sobject-all`)
   - Replace `CONSUMER-KEY` with the consumer key that you copied from your registered agent

## Example Configuration

This example `mcp.json` file is configured to connect Cursor to the `platform/sobject-all` server in a scratch org:

```json
{
  "mcpServers": {
    "Salesforce": {
      "url": "https://api.salesforce.com/platform/mcp/v1/sandbox/platform/sobject-all",
      "auth": {
        "CLIENT_ID": "123my456consumer7890key"
      }
    }
  }
}
```

## Testing the Connection

You can now test the client's connection to the MCP server using Cursor's sidebar. The sidebar uses a natural language chatbot-style interface. See [Test Your MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/testing/test-connection.md) for example prompts to verify your connection.
