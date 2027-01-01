---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a79d4b5dd49ac1532997dc8fd602dd48bbcccf9ea515d105987ace90ae2b54c
title: Server Connection Failures
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/troubleshooting/connection-issues.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/connection-issues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84f3cff415677088dceac840c8a284514a91290b16de54b3a3b1f961f3d6ec1f
products:
  - Salesforce Platform
---
# Server Connection Failures

To troubleshoot server connection issues:

## Step 1: Verify the server URL

Use the URL format that matches your org type and server type:

- For a Sandbox or scratch org with a standard server:
  `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/sobject-all`
- For a Developer, Enterprise, other non-sandbox org with a standard server:
  `https://api.salesforce.com/platform/mcp/v1/platform/sobject-all`
- For a Sandbox or scratch org with a custom server:
  `https://api.salesforce.com/platform/mcp/v1/sandbox/custom/myserver`
- For a Developer, Enterprise, or other non-sandbox org with a custom server:
  `https://api.salesforce.com/platform/mcp/v1/custom/myserver`

If you use the My Domain URL format, check for these common mistakes:

- The URL is missing `/d/` before the My Domain name.
- The server name is missing its `platform/` or `custom/` prefix.

For example, use `https://api.salesforce.com/platform/mcp/v1/d/mycompany/platform/sobject-all`, not `https://api.salesforce.com/platform/mcp/v1/mycompany/sobject-all`. For all URL formats, see [Find Your Server URL](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/client-connection/server-urls.md).

## Step 2: Confirm that the server is activated

Be sure to activate your Salesforce Hosted MCP servers in the Salesforce UI before use.

## Step 3: Test a known server

Try connecting to `sobject-all`.

- If `sobject-all` works, your original server name or configuration is likely incorrect.
- If `sobject-all` also fails, continue to the next steps.

## Step 4: Check Org API eligibility

Confirm that your Org edition supports API access (for example, Developer or Enterprise, or Professional with API access enabled).

## Step 5: Check for local or client issues

- Confirm that you can log in to Salesforce UI from the same machine or network.
- Test with Postman or MCP Inspector. If those tests succeed, the issue is likely specific to your MCP client settings.
