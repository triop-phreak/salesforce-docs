---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e836ed8bec16a59ce132474a334f5cea523d322ae48cec644630bf26ec40ea1d
title: MCP Server Tools for Marketing Cloud Engagement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce-mcp/reference/mce-mcp-tools.md
canonical_url: https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e904f214cabaa978c00f092177c4d6c2b0368f97c68841b919656026eaf5bb6
products:
  - Marketing Cloud Engagement
---
# MCP Server Tools for Marketing Cloud Engagement

The MCP server executes various functions in Marketing Cloud Engagement to help manage the campaigns and content in your org. Each of these predefined functions is called a tool. When you ask your AI assistant to complete a task, it checks to see if any of the tools available on the MCP server are suitable for completing the task. If it finds a suitable tool, it uses the MCP server to execute the function.

For information about setting up and using the MCP server, see the [Guide section](https://developer.salesforce.com/docs/marketing/mce-mcp/guide/mce-mcp.html).

The tools for the MCP server for Marketing Cloud Engagement fall into these categories:

- [Automations](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-automations.md)
- [Campaigns](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-campaigns.md)
- [Contacts](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-contacts.md)
- [Content](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-content.md)
- [Data Extensions](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-data-extensions.md)
- [Email](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-email.md)
- [Journeys](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-journeys.md)
- [Push](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-push.md)
- [SMS](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-sms.md)
- [Tracking](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-tracking.md)
- [Utilities](https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-utilities.md)

In each of these sections, the Permission Scopes column indicates the permission scopes that your managed package must include to use the specified tool.

Where applicable, the Description column contains information about these special considerations to keep in mind when using the tool:

- Asynchronous

  - : The tool performs its function asynchronously. The AI assistant uses a separate tool to check the status of the request, which could consume more tokens.

- Destructive

  - : The tool performs a function that changes data irreversibly. Before you use a destructive tool, ask the AI assistant to perform a dry run of the task or show you the code that it plans to execute.

- Open-world

  - : The tool interacts with data objects that don’t conform to a rigid schema. For example, if a tool retrieves data extensions, the schemas it returns vary based on the fields present in each data extension.

- Read-only

  - : The tool doesn’t modify objects.
