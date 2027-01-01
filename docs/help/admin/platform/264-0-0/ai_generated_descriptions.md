---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f652374be870b903859206a292a0173022421d8b2753f64fbd13f002132abf5c
title: Enhance Your Org Metadata with AI-Generated Descriptions (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ai_generated_descriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ai_generated_descriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 019a327920b89af20be92f9d93839b9f57fedf041c360fadb41256fce35cee6c
description: Generate a plain-language description for each standard and custom object, based on the object's name, fields, relationships, validation rules, and existing description. These descriptions give you and your AI tools with more context about the objects in your org. AI-generated descriptions appear in Object Manager.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Enhance Your Org Metadata with AI-Generated Descriptions (Beta)

Generate a plain-language description for each standard and custom object, based on the object's name, fields, relationships, validation rules, and existing description. These descriptions give you and your AI tools with more context about the objects in your org. AI-generated descriptions appear in Object Manager.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136200e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136200e75 ">To turn on and view AI-generated descriptions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136200e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note AI-Generated Descriptions is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Follow these steps to set up AI-Generated Descriptions.

1. From Setup, enter Metadata in the Quick Find box, then select **Metadata Enrichment**.
2. Click **Get Started**.
3. To turn on Einstein, click **Enable** in the Complete the Prerequisites section.
4. In the Turn On AI-Generated Descriptions (Beta) section, turn on **Turn On AI-Generated Descriptions (Beta)**.
5. In the Turn on AI-Generated Descriptions (Beta) window, click **Next**.
6. Accept the beta service terms, and click **Turn On**.
    
    The background job to generate descriptions starts immediately. To check the status of the job, go to the Background Jobs page in Setup.
7. (Optional) To send the descriptions to Salesforce Catalog, first turn on Data 360. In the Send Descriptions to Salesforce Catalog section, click **Set Up Data 360**. Follow the steps to configure Data 360.
    
    To make the descriptions available to the Metadata Grounding MCP Server and the Salesforce MCP Server, you must send them to Salesforce Catalog.
8. After you set up Data 360, in the same section, click **Set Up Salesforce Catalog** to turn on Salesforce Catalog.

View AI-generated descriptions in Object Manager. To regenerate descriptions for all objects at once, click **Generate AI Descriptions** on the main Object Manager page. To view or regenerate a single object's description, select the object to open its detail page. You can retrieve and deploy AI-generated descriptions by using Metadata API

Keep these considerations in mind when you work with AI-generated descriptions.

- Salesforce doesn't generate descriptions for objects installed from a managed or unlocked package.
- Salesforce treats AI-generated descriptions as system-generated and replaces them each time you regenerate descriptions.
- When you regenerate a description, it reflects any changes to the object's metadata. For example, if you add fields to an object, the regenerated description includes them.
- If you turn off AI-Generated Descriptions, Salesforce stops generating descriptions, and existing descriptions remain in place.
- AI-generated descriptions are read-only.

#### See Also

- [_Salesforce Help_: Discover and Set Up Features with Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US)
- [_Knowledge Article_: Data 360: Accessing & Setting up an Org for the first time](https://help.salesforce.com/s/articleView?id=000389708&type=1&language=en_US)
- [_Salesforce Help_: Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_catalog.htm&type=5&language=en_US)
- [_Salesforce Help_: Turn On Salesforce Catalog](https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_enable.htm&type=5&language=en_US)