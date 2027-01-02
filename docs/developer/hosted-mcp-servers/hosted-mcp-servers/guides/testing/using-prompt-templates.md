---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62d257ba56079b75c4449e2c7981e60392ac6dae2f1a65dcab7cb7573a625d61
title: Use Prompt Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/testing/using-prompt-templates.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/using-prompt-templates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55deda231f3cf2264f4b396543d56d12efaa299596732d83c2467d535d0a78b1
products:
  - Salesforce Platform
---
# Use Prompt Templates

Use your MCP client to access Salesforce prompt templates in your org that were created with Prompt Builder. Add inputs to bring specific data into the template to let the client create a customized response.

To use prompt templates, enable Prompt Builder in your org. You also need to connect your client to your org.

## Available Templates

Prompt templates incorporate your CRM data from merge fields that reference record fields, flows, related lists, Apex, and more. There are two prompt templates available to your MCP client when you use the `platform/sobject-all` hosted MCP server:

- **Create Executive Briefing for Account Review Meeting** (`einstein_gpt__accountReviewBriefing`) generates an executive briefing for an account review meeting by summarizing recent opportunities, cases, and public information about the account.
- **Revenue Reconciliation Analysis** (`einstein_gpt__revenueReconciliationAnalysis`) finds discrepancies between financial accounting records and closed deals.

## Example: Using a Prompt Template with Claude

After you enable Prompt Builder on your org and connect your client to that org, you can access these templates from your client. This example shows how to use the `einstein_gpt__accountReviewBriefing` template with Claude:

1. Click the plus on the Claude chat, then select the connector to your Salesforce org from the menu.

   - For example, if your connector is called MyConnector, the menu item is "Add from MyConnector"

2. Select **Einstein gpt accountReviewBriefing**.

3. Enter the name of an account, then click **Add Prompt**.

   - To create the summary, this prompt template requires input in the form of an account name

4. To review the prompt before sending it, click the text file that appears in the Claude chat.

5. Send the prompt.
   - Claude responds with a briefing about the company named in the account
