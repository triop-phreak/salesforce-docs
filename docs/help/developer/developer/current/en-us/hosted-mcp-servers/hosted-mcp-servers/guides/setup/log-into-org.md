---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b9728df8d0138d4d4e32c9a9ea7e7ed05932227d1b7f0c0c0ee470a5d4719df
title: Log In to Your Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/setup/log-into-org.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/log-into-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b3086f3b8f5dacfb34022c742c84c8a784138dcfefa44d7ab8235f7b0e9e0d7
products:
  - Salesforce Platform
---
# Log In to Your Org

Your MCP client authenticates with your org by using OAuth in a web browser. The MCP specification doesn't support multitenant systems like Salesforce, so you must follow these additional steps:

## Pre-Authentication Steps

1. **Log out of all other Salesforce Orgs.**

2. **Using your default browser, log in to the Org that you want to access from your MCP client.**

   - Be sure to log in to the org where you registered your agent.

3. **Keep the browser open**, since the MCP client will open a new tab in that browser window in a later step.

## Why This Matters

These pre-authentication steps help prevent common authentication failures when connecting MCP clients. By ensuring you're logged into only the target Org before initiating the OAuth flow, you avoid multi-tenant confusion that can cause connection issues.

## Next Steps

After completing these steps, proceed to [configure your MCP client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/client-connection/client-connection-overview.md).
