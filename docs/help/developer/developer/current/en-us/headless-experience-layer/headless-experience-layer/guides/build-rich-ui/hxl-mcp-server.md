---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 438add8d579d91c5ad725307ea63eb7dfc0b35c0adb6dcebdbb91c960c45ac5e
title: Create a Custom Salesforce MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/build-rich-ui/hxl-mcp-server.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-server.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1a7e61fd0dd76e40e7fd202c1857c565edafad4710d12207a6a46c0266833d6
products:
  - Salesforce Platform
---
# Create a Custom Salesforce MCP Server

To use HXL widgets on channels that support MCP (Claude Desktop, Slackbot, and ChatGPT), you need a custom MCP server. You can also update an existing custom MCP server if you prefer.

**note:** You use Setup in your org to create an MCP server. But Setup doesn't currently support configuring the server with HXL resources. After creating the MCP server, retrieve its metadata to your DX project, update the metadata file, and then deploy it back to your org, as described in this topic.

1. In your org's Setup UI, enter `MCP` in the Quick Find box and select **MCP Servers** under **API Catalog**.

1. Click **Add MCP Server**, enter the basic information, and then click **Create**.

   To modify an existing MCP server, click it in the table.

   **important:** Note the MCP Server URL because you'll use it later to configure your MCP client. The URL looks something like `https://api.salesforce.com/platform/mcp/v1/custom/getHotelDetailsMcpServer`.

1. Click **Add Server Assets > Add Tools**.

1. Select **Apex actions** from the dropdown menu on the left, select the Apex invocable action you previously created, and then click **+ Add Tool**. When you're satisfied, click **Save**.

   ![Setup page showing how to create a tool in your MCP server that uses the Apex action.](https://developer.salesforce.com/media/setup-add-mcp-tool.png '{"class": "image-lg"}')

1. In your local DX project, retrieve the metadata file associated with your new MCP server. This example uses the `project` Salesforce CLI command, assumes your MCP server is called `getHotelDetailsMcpServer`, and that you're retrieving from an org with alias `my-org`:

   ```bash
   sf project retrieve start --metadata McpServerDefinition:getHotelDetailsMcpServer --target-org my-org
   ```

   The CLI command retrieves the metadata source to this location in your DX project: `force-app/main/default/mcpServerDefinitions/getHotelDetailsMcpServer.mcpServerDefinition-meta.xml`.

1. Open the MCP server metadata file (such as `getHotelDetailsMcpServer.mcpServerDefinition-meta.xml`) in your IDE and update it by adding the widget resource and then associating it to the MCP tool.

   1. Add a `<resources>` XML element alongside the `<tools>` element and add these child elements that describe your widget:

      - `<resourceName>`: The name of this widget resource. You can use any name; the `<tools>` section uses the name to reference this resource.
      - `<resourceUri>`: The URI of the widget. Use this format: `ui://widget/lightningType/<CLT-API-NAME>`. For example, `ui://widget/lightningType/c__hotelInfoResult`.
      - `<resourceTitle>`: The title of the widget resource.
      - `<description>`: The description of the widget resource.

   1. Add a child `<uiResource>` element to the `<tools>` element that references the `<resourceName>` of the new widget resource you just added. For example:

      `<uiResource>hotelDetails</uiResource>`

      **Important**: Be sure that the value of the `<uiResource>` element exactly matches the value of the `<resourceName>` element for the widget `<resources>` entry. Otherwise your widget won't render correctly.

   Here's an example of an updated MCP server metadata file:

   ![MCP metadata file open in VS Code editor with the <resources> and <uiResource> elements highlighted. ](https://developer.salesforce.com/media/mcp-server-def-metadata1.png)

1. Deploy the updated MCP server definition back to your org. Here's a Salesforce CLI example:

   ```bash
   sf project deploy start --metadata McpServerDefinition:getHotelDetailsMcpServer --target-org my-org
   ```

1. Back in your org's Setup UI, navigate to the details page for your custom MCP server and click **Activate** to activate it. 

You're now ready to configure your org so MCP clients can access it. See [Set Up Your Org for MCP Access](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-mcp-setup-org.md).

## See Also

- [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html)
- [Workshop: Explore Salesforce Hosted MCPs](https://developer.salesforce.com/workshops/headless-360-workshop/explore-salesforce-hosted-mcps/overview)
- [Salesforce CLI Command Reference: project Commands](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project.html)
