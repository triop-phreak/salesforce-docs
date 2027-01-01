---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 789fde896a8d14123fff96299ae9cceeda44df8498a0266e514b7270c7b9b00e
title: "Subagent: Product Description Generation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_pcm_topic_product_description_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_pcm_topic_product_description_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87af38bafc191d7cefbbe80d3454101bf7ee89445095ca1784fe7dd4e00cb045
description: Generate and refine product descriptions and update records with new product descriptions.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Product Description Generation

Generate and refine product descriptions and update records with new product descriptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ProductDescriptionGeneration</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Product Description Generation Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_generate_product_description.htm&amp;language=en_US" target="_blank">Generate Product Description</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Standard Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US" target="_blank">Update Record</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Considerations

- The agent is available to authenticated users in Lightning Experience. Customers and partners who use Experience Cloud don’t yet have access to external digital agents.

## Examples of Utterances That Trigger This Subagent

- "Generate a description for QuantumBit Gold Platform."
- "Generate a description for this product."