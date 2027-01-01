---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 933874023a72eb9ac73cbbb023eec26ffe2517ecc91f5eb2bcef69fbbb0aae31
title: Agentforce for Asset Service Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_asset_service_management_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_management_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 869864c39faadd30fb8ae33b1e159264b60e29913b60086799c965dfcad2c529
description: Service reps in an original equipment manufacturing company can efficiently summarize asset telemetry, create service quotes and work orders based on the information selected by a user, including relevant coverages for products such as asset warranties, service contracts, or entitlements as well as manual discounts. This agent facilitates related actions such as drafting emails.
products:
  - Manufacturing
release: "264"
---
# Agentforce for Asset Service Management

Service reps in an original equipment manufacturing company can efficiently summarize asset telemetry, create service quotes and work orders based on the information selected by a user, including relevant coverages for products such as asset warranties, service contracts, or entitlements as well as manual discounts. This agent facilitates related actions such as drafting emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Make sure you review the available resources for [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US&type=5) and [Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US&type=5) before you implement Agentforce for your company as per your requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Subagent</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Agent Action</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_estimation_topic.htm&amp;release=264.0.0&amp;type=5" title="The Asset Service Estimation subagent in the Asset Service Management Agent template summarizes asset performance and telematics data, generates service quotes, and drafts customer emails to streamline service processes and improve communication.">Asset Service Estimation </a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_asset_service_management_agent__ul_rrs_4c2_fgc"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_asset_service_management_agent__ul_rrs_4c2_fgc">
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;type=5&amp;language=en_US" target="_blank">Draft Or Revise Email </a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;type=5&amp;language=en_US" target="_blank">Query Records </a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;type=5&amp;language=en_US" target="_blank">Get Record Details</a>
              </li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;type=5&amp;language=en_US" target="_blank">Update Record</a>
              </li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_svcquote.htm&amp;type=5&amp;language=en_US" target="_blank">Create Service Quote </a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_getprice_books.htm&amp;type=5&amp;language=en_US" target="_blank">Get Pricebooks</a>
              </li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_getproducts.htm&amp;type=5&amp;language=en_US" target="_blank">Get Products </a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_assetwarranties.htm&amp;type=5&amp;language=en_US" target="_blank">Get Asset Warranties </a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_summ_assetperf.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Asset Performance</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_work_order_management_topic.htm&amp;release=264.0.0&amp;type=5" title="The Asset Service Work Order Management subagent within the Asset Service Management Agent template helps users summarize asset telemetry, generate service quotes, create work orders, and draft customer communications as needed.">Asset Service Work Order Management</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_asset_service_management_agent__ul_k5d_pc2_fgc"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_asset_service_management_agent__ul_k5d_pc2_fgc">
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_svcquote.htm&amp;type=5&amp;language=en_US" target="_blank">GetServiceQuote</a>
              </li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_svcwo.htm&amp;type=5&amp;language=en_US" target="_blank">Create Service Work Order</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Record </a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;type=5&amp;language=en_US" target="_blank">Draft Or Revise Email </a></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Considerations for Asset Service Management](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_management_considerations.htm&release=264.0.0&type=5)**  
    Before creating an agent using the Asset Service Management template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Set Up Agentforce for Asset Service Management](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_management_setup.htm&release=264.0.0&type=5)**  
    Set up and configure features to use Agentforce for Asset Service Management.
- **[Asset Service Management Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_subagents.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions.