---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2819e29f9f4f7321f8cc13c80ae1cb01d7e0fc4cadf8d242944ce1e3b8854e02
title: Test Your MCP Client
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/testing/test-connection.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/test-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e73759f3ebba3ffc1cfa3ab32510daeb450f0fd56c1bb4004567a85b622269e
products:
  - Salesforce Platform
---
# Test Your MCP Client

Once the MCP client has authenticated successfully against the target org, you can test the MCP-based interaction with your org.

Each client is different, though most of them have a chatbot window or UI element in which you can enter a prompt and use the client to send it to the MCP server.

## Simple Test Prompt

Here's a simple prompt that works with the SObject servers:

```
tell me some basic information about the {ACCOUNT NAME HERE} account
```

**Example:**

```
tell me some basic information about the abbott insurance account
```

## Expected Response

Here's how the chatbot might respond:

> Here's some basic information about the Abbott Insurance account based on the Salesforce data available to you:
>
> 🔎 **Account Overview**
>
> - Name: Abbott Insurance
> - Industry: Insurance
> - Type: Customer - Direct
> - Website: https://www.abbott-ins.com/
> - Phone: (847) 694-4800
>
> If you'd like, I can also help you:
>
> - Pull related contacts or opportunities
> - Summarize recent activities on the account
> - Analyze whitespace / growth opportunities
> - Draft outreach messaging tailored to Utilities prospects
>
> Just let me know what you'd like to do next!

## Advanced Testing

For more detailed testing including direct tool calls and response inspection, see [Testing with Postman](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/postman-testing.md).
