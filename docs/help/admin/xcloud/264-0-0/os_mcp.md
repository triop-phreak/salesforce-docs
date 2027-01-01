---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c98b952f8d2f24ceeab38b39b04cf929a36012030188438cd189b7eb9cec2977
title: Use the Omnistudio MCP (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_mcp.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_mcp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e60d99a080fbba6c1c70866fa323142dc1b453b201c14eeffa3632fc23fa0f39
description: Use the Omnistudio Model Context Protocol (MCP) server (Beta) to create Flexcards with a simple prompt or a complex set of requirements.
products:
  - Omnistudio
release: "264"
---
# Use the Omnistudio MCP (Beta)

Use the Omnistudio Model Context Protocol (MCP) server (Beta) to create Flexcards with a simple prompt or a complex set of requirements.

Before You Begin

- Install a client that supports MCP servers.
- Make sure that you have [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) installed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note Omnistudio MCP is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](http://salesforce.com) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Omnistudio MCP includes Flexcard tools designed to handle various input formats, including plain text requirements, screenshots, and detailed PDF specifications. You can also provide image mockups or Figma files to define the layout. These tools automatically construct a functional Flexcard skeleton, establish data source mapping, and generate a preview within a simulated environment.

To use Omnistudio MCP, complete these tasks.

1. In your MCP server client, add this configuration to the MCP configuration file.
    
    ```
    {
      "omnistudio-mcp": {
        "command": "npx -y @salesforce/omnistudio-mcp"
      }
    }
    ```
    
    Your client downloads the required package and starts the server.
2. Authenticate your org via the Salesforce CLI when prompted.
3. Start a new chat and add a test prompt to see if your setup works. You can use this prompt as an example: Create a Flexcard that displays the text “Hello World”.