---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 700b16c11c5093653d0bffdf77d249c5137847fa57c9b2d78e246e3bb0902020
title: Use the MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mcae-mcp/guide/mcae-mcp-use.md
canonical_url: https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a93caea62f21c396f7b4e6f34665efe1ef0820be50c987fc632bce6247fcf91
---
# Use the MCP Server

After you [connect your AI client to the MCP server](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.md#connect-an-mcp-client), describe what you want to do in natural language. The AI client connects to the MCP server to complete your request. If the AI client needs more information, it asks you clarifying questions.

Each tool call runs as your signed-in Salesforce user, with your Account Engagement permissions, in the business unit that you specified when you connected. The AI client can access only the data and actions that you can access in Account Engagement.

## How a Request Works

This example shows how the AI client answers a question about recent prospects by paging through query results.

1. Ask the AI client `Which prospects were created this week?`
2. The AI client calls the `queryProspects` tool. The tool uses a filter that shows only prospects created after the start of the current week.
3. The MCP server validates the arguments and calls the Account Engagement API v5 with your access token and Business Unit ID.
4. The MCP server returns the first page of results. If more results are available, the AI client calls `queryProspects` again for each additional page.
5. The AI client combines the pages and summarizes the matching prospects. If the query reached the 100,000-record cutoff, the AI client tells you that the results are incomplete and suggests an export.

Every tool returns a JSON object. The `result` field contains the Account Engagement API response. When the API returns a warning, such as when a query reaches the 100,000-record cutoff, the `warning` field contains it. When the API reports usage for the request, the `apiUsage` field contains it.

## Query Prospects and Visitor Activities

Ask the AI client to find prospects, look up prospect custom fields, and review visitor activities, such as page views, form submissions, email interactions, and opportunity changes. Try prompts like these:

- `List all prospects created this week.`
- `Show the recent website and email activity for the prospect pat@example.com.`
- `List prospects updated since November 1, and include their Favorite Color custom field.`

Keep these points in mind:

- Query results include only the prospects that you can see. If you don't have permission to view prospects that aren't assigned to you, you see only the prospects assigned to you.
- To include a custom field in prospect results, the query uses the field's API name, which ends in `__c`. The `listProspectCustomFields` tool returns the API names of your prospect custom fields. This tool requires the Prospects > Prospects > Configure Fields permission.
- A query returns a maximum of 100,000 records. For larger result sets, ask the AI client to create an export. See [Export Data](#export-data).

## Work with Campaigns

Ask the AI client to find and review Account Engagement campaigns, or to connect an Account Engagement campaign to a Salesforce campaign. Try prompts like these:

- `List campaigns created this year.`
- `Find the Spring Webinar campaign, and connect it to the Salesforce campaign 701Hs00000AbCdEIAV.`

Keep these points in mind:

- Campaign queries return Account Engagement campaigns, not Salesforce campaign records.
- The MCP server can't list Salesforce campaigns. To connect a campaign, provide the ID of the Salesforce campaign. The ID is 15 or 18 characters long and starts with `701`.
- Connecting campaigns changes the Account Engagement campaign. It doesn't create either campaign, so both campaigns must already exist.
- To check whether an Account Engagement campaign is already connected to a Salesforce campaign, ask the AI client for the campaign's Salesforce ID.

## Import Prospects

Ask the AI client to import prospects from CSV data. The MCP server creates a prospect upsert import. Try prompts like these:

- `Import the prospects in leads.csv. Create prospects for email addresses that don't match an existing prospect.`

Keep these points in mind:

- Column names in the CSV must be Account Engagement API v5 prospect field names. Custom field names include the `__c` suffix. Use only one of `matchId`, `matchSalesforceId`, or `matchEmail` as the matching column.
- By default, an import doesn't create a prospect when no existing prospect matches. To create prospects for unmatched rows, include that instruction in your request, as in the example.
- For a single CSV file of up to 10 MiB, the AI client can upload and submit the import in one step. To import multiple batches, the AI client creates an open import, adds up to 10 batches of up to 10 MiB each, and then submits the import. Every batch must use the same header row. An open import expires if it isn't submitted within 24 hours.
- Imports are processed asynchronously. When results are available, the import status includes the number of prospects created and updated, and the number of errors. Each status check uses an API call, so wait a few minutes between checks.
- If an import batch or submission times out, don't retry it automatically. The request might have taken effect even though no response came back. See [An Import Batch or Submission Timed Out](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-troubleshooting.md#an-import-batch-or-submission-timed-out).
- If you cancel an import, prospect changes that were already processed are kept. You can't cancel completed, failed, or expired imports.

## Export Data

Ask the AI client to create an export for result sets that are too large for a query. Try prompts like these:

- `Export all prospects updated in the last 30 days, and save the file as prospects.csv.`

Keep these points in mind:

- Exports are queued for each business unit and processed oldest first. Large exports can take several hours. Check the status periodically, but don't cancel an export only because it's slow. You can't restart a canceled export.
- An export expires if it doesn't finish within 7 days. Export files expire 7 days after the export completes.
- Each export file is limited to 10 MiB. The MCP server returns export files as Base64-encoded strings, and the AI client can help you save the files locally.

To learn more about the capabilities of the MCP tools for Account Engagement, see the [Tool Reference](https://developer.salesforce.com/docs/marketing/mcae-mcp/references). For size and record limits, see [Limitations](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-considerations.md).
