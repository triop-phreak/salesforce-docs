---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b05ae38898496065cd05a4888796f95a1c1c9c09743785c6743981b677360d22
title: Configure Claude
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/client-connection/claude.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/claude.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 183b38b81811bde5c2eba74f8f92ea4f9d094a0a545116c34527eefa364241f2
products:
  - Salesforce Platform
---
# Configure Claude

Since Anthropic authored the original MCP specification, Claude has strong support for the MCP protocol and works well for developer testing.

These setup steps apply to **Claude.ai** and the **Claude Desktop** app. **Claude Code** inherits the same connection, so after you add the connector, it's also available to Claude Code.

> **Note:** Claude's OAuth callback URL is `https://claude.ai/api/mcp/auth_callback`. When you register your agent, enter this URL in the **Redirect URL** field.

## Setup Steps

1. In the left sidebar, click **Customize**.

2. Click **Plugins**, then click **Add** and select **Add custom connector**.

3. Enter a name for the connector. The name is shown in the connectors list.

4. Enter the server URL, substituting the `SERVER-NAME` from the list of available servers.

   **Server URL format:**

   - For **all production orgs**: `https://api.salesforce.com/platform/mcp/v1/<SERVER-NAME>`
   - For **sandbox or scratch orgs**: `https://api.salesforce.com/platform/mcp/v1/sandbox/<SERVER-NAME>`

   If your org blocks logins from `login.salesforce.com` or `test.salesforce.com`, use the My Domain URL format instead. See [Find Your Server URL](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/server-urls.md).

   **Example:** To use the `platform/sobject-all` server in a scratch org:

   ```
   https://api.salesforce.com/platform/mcp/v1/sandbox/platform/sobject-all
   ```

5. Click **Continue**.

6. Under **OAuth client**, select **Use your own OAuth client**.

7. In **OAuth Client ID**, paste the consumer key that you copied from your registered agent. This is the agent's public identifier, not an API key or token.

8. If you registered your agent as a provider (hosted) client, paste the consumer secret that you copied from your registered agent in **OAuth Client Secret**. Otherwise, leave it blank.

9. Click **Connect** next to the connector you created.

   Claude redirects to the org where you registered your agent. If you've logged in already, the user challenge is skipped and the flow proceeds forward, obtaining an access token and sending it back to Claude.

## Configure Tool Permissions (Optional)

If authentication completes successfully, you can click **Configure** to configure the tools available in the MCP server you've chosen, allowing you to adjust permission settings.

## Testing the Connection

You can now test the client's connection to the MCP server by using Claude's chatbot features. See [Test Your MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/testing/test-connection.md) for prompt examples.

## See Also

- [Connect Claude with Salesforce Hosted MCP Servers](https://developer.salesforce.com/blogs/2026/05/connect-claude-with-salesforce-hosted-mcp-servers)
