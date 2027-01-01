---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3a7cde3d99bac3a06ac758d213797cec21835b0f0c876ebb7ee88c9ed7c1f17
title: Service | Enhance Product Description
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_enhance_product_description.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_enhance_product_description.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3292b19f4eb2d6d8ee3ae572a2b3cc5e6c61903a03906bdce0c858808a5f27a2
description: Analyzes product descriptions against customer reviews to identify discrepancies, align features, and suggest improved descriptions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Service | Enhance Product Description

Analyzes product descriptions against customer reviews to identify discrepancies, align features, and suggest improved descriptions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions with Data 360 and the Customer Signals Intelligence add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d39904e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39904e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d39904e67 d39904e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">EnhanceProductDescription</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>

## Enhance Product Description and Prompt Templates

This agent action analyzes product descriptions and reviews to generate a summary of aligned and misaligned feedback, and produces an enhanced product description.

## Guidelines and Considerations

The Enhance Product Description action requires the activation of Customer Experience Intelligence.