---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9e9adfe4909c1f9dcf4f1c95a1cef7422e727b8320be40920a30276a411d5cd
title: Authentication Issues
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/troubleshooting/authentication-issues.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/authentication-issues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1793c119026bb437dd2c9176e93c55e5a2a4ae2d245f9454553195d1e8f809f3
products:
  - Salesforce Platform
---
# Authentication Issues

Use this section if your client reaches the server but cannot complete sign-in.

## Step 1: Verify external client app configuration

If your client requires an external client app, make sure that setup exactly matches the Salesforce Hosted MCP Server requirements.

## Step 2: If using Vibes

If you are using Vibes as your MCP client, an external client app is not required.
Follow Vibes documentation for setup and troubleshooting.

## Step 3: Verify callback/redirect URL

Make sure the callback (redirect) URL in your client exactly matches what is configured in Salesforce.

## Step 4: Confirm OAuth support

Your MCP client must support an OAuth flow compatible with Salesforce Hosted MCP Servers.

## Step 5: Isolate client-specific problems

Try the same connection/sign-in in Postman or MCP Inspector.

- If it works there, review your MCP client's authentication setup.
