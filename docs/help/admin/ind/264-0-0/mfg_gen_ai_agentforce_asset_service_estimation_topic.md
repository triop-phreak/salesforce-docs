---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e47304aa9cf0676495a7e86d442e7386b23426cd5d90b7da2b602a8b34a5c192
title: "Subagent: Asset Service Estimation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_asset_service_estimation_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_estimation_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4aae65974eb4815e24afd2dac1efffca0d3a4b02714a77165fffd54cc5528699
description: The Asset Service Estimation subagent in the Asset Service Management Agent template summarizes asset performance and telematics data, generates service quotes, and drafts customer emails to streamline service processes and improve communication.
products:
  - Manufacturing
release: "264"
---
# Subagent: Asset Service Estimation

The Asset Service Estimation subagent in the Asset Service Management Agent template summarizes asset performance and telematics data, generates service quotes, and drafts customer emails to streamline service processes and improve communication.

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

          <td class="slds-cell-wrap" style="vertical-align:top;">AssetServiceEstimation</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_asset_service_estimation_topic__mfg_gen_ai_agentforce_templates_in_manufacturing_cloud_ul_rrs_4c2_fgc"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_asset_service_estimation_topic__mfg_gen_ai_agentforce_templates_in_manufacturing_cloud_ul_rrs_4c2_fgc">
              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;language=en_US&amp;type=5" target="_blank">Draft Or Revise Email</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US&amp;type=5" target="_blank">Query Records</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US&amp;type=5" target="_blank">Get Record Details</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US&amp;type=5" target="_blank">Update Record</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_svcquote.htm&amp;language=en_US&amp;type=5" target="_blank">Create Service Quote</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_getprice_books.htm&amp;language=en_US&amp;type=5" target="_blank">Get Pricebooks</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_getproducts.htm&amp;language=en_US&amp;type=5" target="_blank">Get Products</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_assetwarranties.htm&amp;language=en_US&amp;type=5" target="_blank">Get Asset Warranties</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_summ_assetperf.htm&amp;language=en_US&amp;type=5" target="_blank">Summarize Asset Performance</a></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><a name="mfg_gen_ai_agentforce_asset_service_estimation_topic__ul_lry_zwz_z3c"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_asset_service_estimation_topic__ul_lry_zwz_z3c">
              <li dir="ltr"><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&amp;language=en_US&amp;type=5" target="_blank">Enable Data 360</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_ingest_data.htm&amp;type=5&amp;language=en_US" target="_blank">Ingest external Manufacturing data into Data 360</a></li>

              <li><a href="https://help.salesforce.com/s/articleView?id=sales.quotes_enable.htm&amp;language=en_US&amp;type=5" target="_blank">Enable Quote settings</a></li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Considerations

- Configure and enable the Asset object and related data such as Work Type, Product Required, Asset Warranty, Product, Price Book, Service Contract, Entitlement, and related coverage records. Quote and Work Order records are generated dynamically by the agent during runtime based on user interactions.
- Include telemetry and service data on asset records for accurate estimation and summarization.
- Ensure that product records associated with warranties and service work have the Product Family set to Parts, Labor, or Visit. If the Product Family contains any other value, coverages don't display. For accurate coverage calculations, the `Product` on the `ProductWarrantyTerm` record must match the `Product` on `ProductRequired`object by both product name and product record ID.

## Examples of Utterances That Trigger This Subagent

- "Summarize the asset record."
- “Give repair estimates for this Asset.”
- "Summarize the telemetry information for this asset record."
- "Show me the relevant price books for this work type."
- "Draft an email to the customer with the quote details."

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Here’s how service representatives at manufacturing companies can manage asset services for a customer by using Agentforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90847e244">Example Utterance or User Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90847e247">Standard Action Engaged</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90847e250">Agent Response</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e244 ">"Summarize the asset record for Marine Generator 2X 2024"</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e247 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_summ_assetperf.htm&amp;language=en_US&amp;type=5" target="_blank">Summarize Asset Performance</a></td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e250 ">The agent summarizes the asset's telemetry and service data and checks for
                  fault codes. If codes exist, it prompts for a repair estimate.</td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e244 ">"Create a repair estimate"</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d90847e247 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;type=5&amp;language=en_US" target="_blank">Query Records</a> (to get the work
                  types)</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e250 ">The agent prompts for a work type and shows a list of the associated work types
                  for user selection.</td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e244 ">"General Service"</td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e250 ">The agent searches for matching work types and shows a list of price books
                  containing all products associated with the user selected work type.</td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e244 ">"Standard Maintenance Price Book"</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e247 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_getprice_books.htm&amp;language=en_US&amp;type=5" target="_blank">Get Pricebooks</a></td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e250 ">The agent shows a list of products from the price book, including their prices
                  and a quantity edit box for user input.</td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e244 ">"1 Cabin Air Filter and 4 Floor Mats"</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e247 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_getproducts.htm&amp;language=en_US&amp;type=5" target="_blank">Get Products</a></td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e250 ">
                  <p>The agent shows a list of associated, active coverages for each product that
                    the user can select from. The user can select a different coverage for each product
                    if required. </p><a name="mfg_gen_ai_agentforce_asset_service_estimation_topic__ul_xnf_pqm_djc"><!-- --></a>
                  <ul id="mfg_gen_ai_agentforce_asset_service_estimation_topic__ul_xnf_pqm_djc">
                    <li>Asset Warranties</li>

                    <li>Service Contract</li>

                    <li>Entitlement</li>

                  </ul>
                  <p style="margin-bottom:0;">The agent prompts for a manual discount percentage.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e244 ">"Apply a 12.5% discount"</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e247 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_svcquote.htm&amp;language=en_US&amp;type=5" target="_blank">Create Service Quote</a></td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e250 ">The agent requests user confirmation of the selected information and then
                  confirmation to create the quote. Once confirmed, it generates the service quote and
                  presents the final details.</td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e244 ">"Draft an email to the customer"</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e247 "><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_draft_or_revise_email.htm&amp;type=5&amp;language=en_US" target="_blank">Draft Or Revise Email</a></td>

                <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d90847e250 ">The agent drafts an email using the asset’s contact details and includes the
                  itemized quote information.</td>

              </tr>
            </tbody>
          </table>