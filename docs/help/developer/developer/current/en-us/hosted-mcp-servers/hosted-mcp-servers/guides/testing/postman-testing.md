---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54b60c1694e0c1e229393b7dfe2386ed237d7efa2b2aca14a2b760c7f4898d74
title: Test with Postman
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/testing/postman-testing.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/postman-testing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0172556a958955d8d476b064d3458811d23a09265935a24c071b14ddbc339e9
products:
  - Salesforce Platform
---
# Test with Postman

Once you've configured Postman with OAuth 2.0 authentication for Salesforce, you can test the MCP server by calling its tools. This page walks through basic testing scenarios to verify your connection is working correctly.

## Testing Tools Without Parameters

Some MCP tools don't require any input parameters, making them ideal for initial testing. A simple example is `getUserInfo`, which returns information about the currently authenticated user.

### Steps to Test

1. In the **Message** tab, you'll see a list of available tools on the left side.

2. In the right pane, you'll see a JSON structure with `"method": "tools/call"` and a `"params"` section.

3. Click on a tool name (such as `getUserInfo`) in the left pane. Postman automatically populates the JSON in the right pane:

   ```json
   {
     "method": "tools/call",
     "params": {
       "name": "getUserInfo",
       "arguments": {}
     }
   }
   ```

4. Click **Run** in the upper right corner.

5. View the results in the **Response** pane at the bottom of the window.

### Expected Results

For `getUserInfo`, you'll see information about the current authenticated user — name, role, profile, timezone, and preferences.

## Testing Tools With Parameters

Many MCP tools require input parameters. The `soqlQuery` tool is a good example that lets you execute SOQL queries against your Salesforce org.

### Steps to Test

1. Click on `soqlQuery` in the tools list on the left side. Postman populates the JSON structure in the right pane:

   ```json
   {
     "method": "tools/call",
     "params": {
       "name": "soqlQuery",
       "arguments": {}
     }
   }
   ```

2. Add your SOQL query to the `arguments` object. For example, to query Account records:

   ```json
   {
     "method": "tools/call",
     "params": {
       "name": "soqlQuery",
       "arguments": {
         "query": "SELECT Id, Name, Type, Industry, Phone, Website, BillingStreet, BillingCity, BillingState, NumberOfEmployees, AnnualRevenue FROM Account WHERE Name = 'Abbott Insurance'"
       }
     }
   }
   ```

3. Click **Run** in the upper right corner.

4. View the query results in the **Response** pane at the bottom.

### Expected Results

The response shows the matching Account records with all requested fields.

## What to Try Next

Once you've successfully tested these basic tools, you can explore other available tools:

- **getObjectSchema** - Get schema information about Salesforce objects
- **getRelatedRecords** - Retrieve related records for a given record
- **listRecentSobjectRecords** - Get recently viewed records of a specific object type
- **find** - Search across multiple objects using SOSL

Each tool will have different required and optional parameters. Click on the tool name in Postman to see the parameter structure, then add your specific values in the `arguments` object before clicking **Run**.

## Important Note About MCP and LLMs

The MCP server itself is completely deterministic and does not involve an LLM for tool calls. When you call a tool directly in Postman, you're making direct API calls to Salesforce and receiving structured responses—no language model is processing your requests or responses.

Postman offers AI-powered developer tools that allow you to connect an LLM to the MCP server responses if you want to test agentic workflows. These AI features are separate capabilities within Postman and are not part of the MCP server itself.
