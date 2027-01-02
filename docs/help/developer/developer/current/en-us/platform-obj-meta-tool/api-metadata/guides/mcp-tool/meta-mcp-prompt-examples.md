---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6e691e362237e25d6cd9c0a535655e209373cb945c777e705bf90b234a00e33
title: "Step 2: Test Your Connection to the MCP Server"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/mcp-tool/meta-mcp-prompt-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-mcp-prompt-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e9a1109d939262fe6397ff8e944359a9290e3f590167f30644d64226817b6fb
products:
  - Salesforce Platform
---

# Step 2: Test Your Connection to the MCP Server

Use simple prompts to test your client’s connection to the Salesforce API Context MCP server you configured.

## Example 1

In your client's chat field, enter the prompt "Query the Salesforce API Context MCP tools to get the metadata context for the CustomTab Metadata Type".

The MCP client should respond with information about the CustomTab Metadata Type.

## Example 2

In your client's chat field, enter the prompt "Can you create a new custom object to track Projects with the following fields: Start Date (date), End Date (date), and Budget (number). Use the Salesforce API Context MCP tools as context when creating each metadata type."

The MCP client should respond with information about the CustomObject and CustomField Metadata Types. The MCP client uses this context to generate the proper metadata XML files.
