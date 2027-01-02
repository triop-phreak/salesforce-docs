---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b88235e506930f5d085c4d70f0009fc96540ef1ab5d8fb940e7c28ce1181ca06
title: "Step 3 (Optional): Configure a Rule"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/mcp-tool/meta-mcp-configure-rule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-mcp-configure-rule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b40efb40ff8a6870173d8030c6098f460f61b7e878a1acd0eb60a9296302d78
products:
  - Salesforce Platform
---

# Step 3 (Optional): Configure a Rule

​​To help the MCP server function optimally, you can create a rule that guides your AI assistant, such as Agentforce Vibes or Cursor Agent, to call the Metadata API Context MCP tools. An AI rule is a plain-text file like markdown that provides specific instructions, context, or constraints to your AI assistant.

Use this example rule to make sure that the Metadata API Context MCP tools are called to provide AI with additional context when generating metadata XML files. This helps ensure the structural integrity of the metadata XML files generated, and minimize errors during deployment.



````nolang
# Rule: Salesforce Metadata Generation

##Description: To guarantee the creation of accurate and deployable Salesforce metadata files, you must use these tools from the `salesforce-api-context` MCP server:
    - `get_metadata_type_sections`
    - `get_metadata_type_context`
    - `get_metadata_type_fields`
    - `get_metadata_type_fields_properties`
    - `search_metadata_types`

These tools provide comprehensive contextual information—including complete field definitions, valid values, and constraints—that's essential for correctly determining the required entity shape and creating a valid Salesforce metadata file structure.

## Constraints
1. **One metadata type at a time** - finish one metadata type before starting the next one
3. **One metadata type per tool call** - don't batch metadata types when calling the MCP tools
4. **Child metadata types need their own context** - if adding any child metadata inside a parent metadata's file, treat the child metadata seperately; don't rely on the parent's schema for creating child metadata

## Workflow
### Step 1: Metadata loop - Execute for each metadata type
For each metadata type, use these tools from `salesforce-api-context` MCP server to get metadata type context:
- `get_metadata_type_sections`
- `get_metadata_type_context`
- `get_metadata_type_fields`
- `get_metadata_type_fields_properties`
- `search_metadata_types`

### Step 2. Verify deployment
```bash
sf project deploy start --dry-run -d "force-app/main/default" --target-org <alias> --test-level NoTestRun --wait 10 --json
```
On failure: attempt to fix the errors and re-run, retrying up to a maximum of 3 times until it succeeds.

## Anti-patterns
| Don't | Why | Do |
|-------|-----|-----|
| Batch types in calls to MCP tools | Violates constraint | One type per call |

````

For more details about configuring AI rules, see:

- _Agentforce Vibes Extension_: [Agentforce Rules](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/devagent-rules.html)
- _Cursor Docs_: [Rules](https://cursor.com/docs/context/rules)
