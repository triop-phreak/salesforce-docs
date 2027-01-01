---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fa0e76c7df35560a403d2f68b0681536331e02628c3b4b0ba27c42d7b890bd9
title: "Subagent: Inventory Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_inventory_management_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_inventory_management_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 311c9601a9e310a2174667971036e3978b888847fdddfb2cb77becdc57332058
description: Use the Inventory Management subagent to quickly search for inventory items across multiple locations, generate comprehensive summaries with stock status and quantities, and create product replenishment requests with ease.
products:
  - Manufacturing
release: "264"
---
# Subagent: Inventory Management

Use the Inventory Management subagent to quickly search for inventory items across multiple locations, generate comprehensive summaries with stock status and quantities, and create product replenishment requests with ease.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Subagent Details">
      <caption>Subagent Details</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">InventoryManagement</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_inventory_management_topic__mfg_gen_ai_agentforce_templates_in_manufacturing_cloud_ul_wd1_54z_z3c"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_inventory_management_topic__mfg_gen_ai_agentforce_templates_in_manufacturing_cloud_ul_wd1_54z_z3c">
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_searchcriteria_and_results.htm&amp;language=en_US&amp;type=5" target="_blank">Get Search Criteria and Results</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_productrequests.htm&amp;language=en_US&amp;type=5" target="_blank">Create Product Request</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_summarize_inventorydetails.htm&amp;language=en_US&amp;type=5" target="_blank">Summarize Inventory Details</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_inventory_management_topic__ul_lry_zwz_z3c"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_inventory_management_topic__ul_lry_zwz_z3c">
              <li dir="ltr">Criteria-Based Search and Filter (CBSF) </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

- You can directly create a product request or create product requests after a search or stock summarisation. When accessing the CBSF search page from the agent window, products are automatically filtered based on your search criteria. From the results, select one or more items that are in shortage, then click Create Product Request. Review and, if necessary, update the suggested source location and quantity. These suggestions are generated based on replenishment policies, past requests, transfers, and nearby locations. When ready, click **Create** Create to submit all selected items in a single, consolidated request.
- All search and summary actions use the Product Inventory Searchable Field (PSF) flat entity. To ensure correct results, verify that the fields mapped in PSF contain up-to-date inventory, location, and stock status values.

## Examples of Utterances That Trigger This Subagent

- “Summarize inventory for Ohana East location”
- “Show me the top excess items across all my locations”
- "find vehicles that run with Diesel"
- "search inventory for vehicles that were recalled recently"
- "Give me the stock status of products in the Mumbai warehouse."
- "Create Product request for <Product Item ID / PI-XXXX>"
- "I want to look for WagonR with odometer reading of over 10k km"