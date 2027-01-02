---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d65cc9d8d9dbb20790bc36a67dc22721826beca388d927f24918f2c487d5f16
title: Create the Apex Invocable Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-mcp-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3dd4236ccb6857a37e50560c25159cb1e9457ffaa9caf6d07e6a96082929ac0
products:
  - Salesforce Platform
---
# Create the Apex Invocable Action

Your widget displays data from an object in your org, such as a HotelInfo custom object. While there are multiple ways to get the data, a standard approach is to create an Apex class that contains a SOQL query for the HotelInfo object. The Apex class returns the results in the shape of one of your custom Lightning types schema. You later use this Apex class to create an MCP tool in your custom MCP server.

1. In your local DX project, create the Apex class that queries your org and returns output shaped to the schema of one of your custom Lightning types.

   Make sure your Apex code meets the requirements for an Apex invocable action. For example, the Apex class must be `global` and the method that returns results must be annotated with `@InvocableMethod`. See these links for full details:

   - [Connect Your Widget to a Custom Lightning Type](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-rich-ui.md#connect-your-widget-to-a-custom-lightning-type) for details about the two required custom Lightning types.
   - [Apex Actions](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/invocable-actions.html)

2. Deploy your Apex class to your org. For example, to use a Salesforce CLI command to deploy to the org with alias `my-org`, run this command:

   ```bash
   sf project deploy start --metadata ApexClass:HotelSearchResult --target-org my-org
   ```

Your Apex invocable action is ready to become an MCP tool. See [Create a Custom MCP Server](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-server.md).

## See Also

- [Salesforce Dev Blog: Expose Custom Apex as a Hosted MCP Tool for Agents](https://developer.salesforce.com/blogs/2026/05/expose-custom-apex-as-a-hosted-mcp-tool-for-agents)
- [Trailhead: Agent Customization with Apex](https://trailhead.salesforce.com/content/learn/modules/agent-customization-with-apex)
- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)
- [Apex @InvocableMethod Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)
- [Apex Actions](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/invocable-actions.html)
- [Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)
- [_Salesforce CLI Command Reference_: project Commands](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project.html)
