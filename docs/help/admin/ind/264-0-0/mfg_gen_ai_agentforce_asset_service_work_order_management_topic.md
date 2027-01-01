---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fc073494cc7d0fe1acdf45e4d64de6aba546b32d136392105a84dff5f6ec9fe
title: "Subagent: Asset Service Work Order Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_asset_service_work_order_management_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_work_order_management_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0bbfa50f0748b44e7df63252affc231864f00ad7999a033facdab704011aa12
description: The Asset Service Work Order Management subagent within the Asset Service Management Agent template helps users summarize asset telemetry, generate service quotes, create work orders, and draft customer communications as needed.
products:
  - Manufacturing
release: "264"
---
# Subagent: Asset Service Work Order Management

The Asset Service Work Order Management subagent within the Asset Service Management Agent template helps users summarize asset telemetry, generate service quotes, create work orders, and draft customer communications as needed.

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

          <td class="slds-cell-wrap" style="vertical-align:top;">AssetServiceWorkOrderManagement</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_asset_service_work_order_management_topic__ul_tzw_dxz_z3c"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_asset_service_work_order_management_topic__ul_tzw_dxz_z3c">
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_svcquote.htm&amp;type=5&amp;language=en_US" target="_blank">Get Service Quote</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_svcwo.htm&amp;type=5&amp;language=en_US" target="_blank">Create Service Work Order</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&amp;language=en_US&amp;type=5" target="_blank">Summarize Record</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;language=en_US&amp;type=5" target="_blank">Draft Or Revise Email</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_asset_service_work_order_management_topic__ul_lry_zwz_z3c"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_asset_service_work_order_management_topic__ul_lry_zwz_z3c">
              <li dir="ltr"><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&amp;language=en_US&amp;type=5" target="_blank">Enable Data 360</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_ingest_data.htm&amp;type=5&amp;language=en_US" target="_blank">Ingest external Manufacturing data into Data 360</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=sales.quotes_enable.htm&amp;language=en_US&amp;type=5" target="_blank">Enable Quote settings</a></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

- Configure and enable the Asset object and related data such as Work Type, Product Required, Asset Warranty, Work Order, Quote, and Price Book. Quote and Work Order records are generated dynamically by the agent during runtime based on user interactions.
- Include telemetry and service data on asset records for accurate estimation and summarization.

## Examples of Utterances That Trigger This Subagent

- "Get the service quote."
- "Create a work order"
- "Generate a summary of the Work Order/Quote"
- "Create a Quote for the mentioned work type"

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Here's how service representatives can use the Asset Service Work Order Management subagent to create work orders for products that require maintenance. .

  
| User Input | Action Used | Agent Response |
| --- | --- | --- |
| "Show me service quotes for the generator unit." | [Get Service Quote](https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_svcquote.htm&type=5&language=en_US) | Agent retrieves and presents active and approved quotes for the generator unit. |
| "Create a work order for quote Q-2031." | [Create Service Work Order](https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_svcwo.htm&type=5&language=en_US) | Agent creates a work order based on quote Q-2031. |
| "Can you summarize this work order?" | [Summarize Record](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&type=5&language=en_US) | Agent provides a summary of the work order details, including asset, issue, and service timeline. |
| "Send this work order to the customer." | [Draft Or Revise Email](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&type=5&language=en_US) | Agent generates an email draft containing the work order details. |