---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee6316bd53887adaf22ab642c3250c86e9d8e2f5793bf6a11e479eac1da10255
title: Troubleshoot the MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mcae-mcp/guide/mcae-mcp-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9939b9e23c294b97e7dee52be11d2dfede2d13de2b6fe781e532063a84edb272
---
# Troubleshoot the MCP Server

Find solutions to errors and common issues that can occur when you use the MCP server for Account Engagement.

## Error Handling

The MCP server returns transport and authentication errors as HTTP status codes, and tool call errors as MCP tool errors. When the Account Engagement API rejects a request, the tool error message has the form `Pardot API returned HTTP <status> (code <code>): <message>`.

| Error                                                                 | Cause                                                                                                                                                                                                                                                   | Resolution                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTTP 401                                                              | The MCP connection isn't authenticated, so the request doesn't have an Authorization header.                                                                                                                                                            | In Claude Code, enter `/mcp`, select `mcae`, and then select **Authenticate**.                                                                                                                                                                                                                     |
| HTTP 401, `error="invalid_token"`                                     | The Account Engagement API rejected the access token. The token expired or was revoked, or the external client app issues JWT-based access tokens, which aren't supported.                                                                              | In Claude Code, enter `/mcp`, select `mcae`, and then select **Authenticate**. If the error continues, ask your admin to create an external client app with **Issue JSON Web Token (JWT)-based access tokens for named users** deselected. Then reconnect using the consumer key from the new app. |
| HTTP 403                                                              | The request came from a browser-based client, which isn't supported. The server rejects requests that include a browser Origin header.                                                                                                                  | Connect using Claude Code.                                                                                                                                                                                                                                                                         |
| HTTP 421                                                              | The MCP connection uses a host name or IP address that the server doesn't accept.                                                                                                                                                                       | Remove the MCP connection. Add it again with the URL `https://mcp.pardot.com/mcp` for a production instance or `https://mcp.demo.pardot.com/mcp` for a sandbox.                                                                                                                                    |
| HTTP 400                                                              | The client doesn't fully support the Streamable HTTP transport. The request body isn't a single JSON-RPC message, the `MCP-Protocol-Version` header isn't supported, or the `Accept` header doesn't include `application/json` and `text/event-stream`. | Connect using Claude Code.                                                                                                                                                                                                                                                                         |
| HTTP 413                                                              | The request body is larger than 12 MiB, usually because an import CSV is too large.                                                                                                                                                                     | Split the CSV into files of 10 MiB or less. Ask your AI client to add each file to the import as a separate batch.                                                                                                                                                                                 |
| Tool error: `Missing Authorization or Pardot-Business-Unit-Id header` | The MCP connection was added without the `Pardot-Business-Unit-Id` header.                                                                                                                                                                              | Enter `claude mcp remove mcae`. Then add the connection again with the command in [Connect an MCP Client](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.md#connect-an-mcp-client), including `-H "Pardot-Business-Unit-Id: <BUSINESS_UNIT_ID>"`.                                                                                  |
| Tool error: code 182                                                  | The Business Unit ID isn't valid. This error often occurs when the MCP connection is set up using the Salesforce org ID instead of the Business Unit ID.                                                                                                | Find your 18-character Business Unit ID. Remove the MCP connection and add it again with the correct ID.                                                                                                                                                                                           |
| Tool error: HTTP 401 (code 49)                                        | The user isn't valid for the business unit. The Business Unit ID is wrong, or the Salesforce user isn't mapped to an Account Engagement user in that business unit.                                                                                     | Check your Business Unit ID. If it's correct, ask your admin to map your Salesforce user to an Account Engagement user in that business unit.                                                                                                                                                      |
| Tool error: HTTP 404                                                  | The record doesn't exist, or the user's Account Engagement role doesn't have a permission that the tool requires.                                                                                                                                       | Check the record ID. If it's correct, ask your admin to assign the permissions listed in [Configure Permissions](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.md#configure-permissions).                                                                                                                                         |
| Tool error: other Account Engagement API errors                       | The API rejected the request, for example because of an invalid field or an exceeded API limit. The message includes the API's HTTP status, error code, and description.                                                                                | Ask your AI client to correct the request based on the error message. For API limits, wait several minutes and try again.                                                                                                                                                                          |
| Tool error: argument validation                                       | An argument was blank or invalid, so the request wasn't sent to the API.                                                                                                                                                                                | Ask your AI client to correct the argument named in the error message.                                                                                                                                                                                                                             |
| Tool error: `Failed to reach the Pardot API`                          | A network error or timeout occurred while calling the API. The request might have taken effect even though no response came back.                                                                                                                       | For queries, try again. For imports, don't retry. Ask your AI client to get the import status, and then follow the guidance in the error message.                                                                                                                                                  |

## Sign-In Fails, or the Client Can't Connect

**Cause:** The external client app is still propagating, or its callback URL, PKCE, or Permitted Users settings don't match the setup instructions.

**Solution:** Make sure to follow all of the steps in [Set Up the MCP Server](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.md). Wait 10 to 15 minutes after you create the app, and then try again.

## A Query Returns Fewer Records Than Expected

**Cause:** The user can see only prospects assigned to them, or the query reached the 100,000-record cutoff.

**Solution:** Make sure your permissions let you view prospects that aren't assigned to you. If your query exceeds the 100,000-record limit, the response from the MCP server includes a warning. Ask your AI agent to check the `warning` field in the response. If the query returned more than 100,000 records, ask your agent to create an export.

## An Export Stays in Waiting or Processing for a Long Time

**Cause:** Exports are added to a queue and the oldest export requests are processed first.

**Solution:** Large exports can take several hours. Check the status periodically, but don't cancel an export only because it's slow.

## An Import Batch or Submission Timed Out

**Cause:** Occasionally, a request takes effect even though you didn't get a response.

**Solution:** Don't retry the batch automatically. Ask your AI agent to cancel the import and start a new one. For a submission, ask your AI agent to get the import status. If the import is still open, submit it again.
