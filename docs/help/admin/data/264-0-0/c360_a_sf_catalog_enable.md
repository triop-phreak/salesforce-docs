---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bef020bc12c1de7abbfd80f8d953a13926b2035b660f78226833d56d1cb23ae
title: Turn On Salesforce Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sf_catalog_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 422f6c87befbde63f4f041624c83590715ea9c188b90a5724c49bc2412f0124e
description: Make your org's metadata available to AI agents with natural language queries by enabling Salesforce Catalog.
products:
  - Data 360
release: "264"
---
# Turn On Salesforce Catalog

Make your org's metadata available to AI agents with natural language queries by enabling Salesforce Catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d126439e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126439e59 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126439e59 ">
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up and Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US), and review Salesforce Catalog considerations.

Salesforce Catalog is a Data 360 feature that can run on separate infrastructure, with different security protections and physical hosting locations than Agentforce Vibes. Review the [Salesforce Trust and Compliance Documentation.](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/)

1. From **Data Cloud Setup**, under Feature Management, select **Feature Manager**.
2. To turn on Salesforce Catalog, next to the feature name, click **Enable**.
    
    - After you turn on Salesforce Catalog, an initial full sync extracts and ingests your org's structural and operational metadata, and then enriches it with generative AI. This process can take time depending on the size of the org.
    - After the initial sync completes, Salesforce Catalog keeps your metadata current through incremental metadata sync for supported metadata types and a daily full refresh. For more information see, [Metadata Extraction and Refresh](https://help.salesforce.com/s/articleView?id=data.c360_a_metadata_ext_rfsh.htm&type=5&language=en_US).
    - The initial sync usually takes about an hour, depending on the size of your org. The Metadata Grounding Model Context Protocol (MCP) server is available after the initial sync completes.
3. Turn on the Metadata Grounding Model Context Protocol (MCP) server in your org by following the steps in [Activate MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/activate-mcp-servers.html).

After the MCP server is activated, you can toggle it on in Agentforce Vibes. For Agentforce Vibes see, Metadata Grounding MCP Server in [Agentforce Vibes Developer Guide: Metadata Grounding MCP Server (Beta)](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-mdgrounding.html). To connect to the Metadata Grounding MCP server from other AI clients such as Claude, ChatGPT, or Cursor, follow the steps in [Connecting an MCP Client](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/client-connection-overview.html). After you turn on the MCP server, your AI client can connect to a Salesforce org and act on behalf of authorized users.

For more information on Metadata Grounding MCP server capabilities, see [Metadata Grounding MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/metadata-grounding.html).