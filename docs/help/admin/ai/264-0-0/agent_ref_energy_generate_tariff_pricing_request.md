---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bebb2c870d64945f305475b9bc59e8422eb3cdcaa0ffce5affbd8d558f6958fd
title: Energy & Utilities | Generate Tariff Pricing Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_energy_generate_tariff_pricing_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_generate_tariff_pricing_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17a1e2b4e6b913c616ee6e50153444e78dcfa2b21888bfd4f5fd943271746e5a
description: Generates the pricing request for the Get Fully Priced Products action from the selected fuel category, consumption context, chosen service points, and price-impacting tariff attributes. Emits one service point entry per required fuel (Electricity, Gas, or both for Dual Fuel), each with its consumption details and resolved tariff attributes.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Energy & Utilities | Generate Tariff Pricing Request

Generates the pricing request for the Get Fully Priced Products action from the selected fuel category, consumption context, chosen service points, and price-impacting tariff attributes. Emits one service point entry per required fuel (Electricity, Gas, or both for Dual Fuel), each with its consumption details and resolved tariff attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> , and<strong> Developer</strong> Editions with the Agentforce for Energy &amp; Utilities add-on or included in Agentforce 1 Energy &amp; Utilties Edition. Requires each user to have the Agentforce for Energy &amp; Utilities add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117230e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117230e70 ">To enable agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117230e70 ">
            <p>Manage AI Agents AND the admin user permission for the agent type you want to
              create</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117230e70 ">To build and manage agents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117230e70 ">
            <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Customize
              Application</p>
          </td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">GenerateTariffPricingRequest</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Generate Request for Tariff Pricing</p>
              <p style="margin-bottom:0;">(GenerateRequestForTariffPricing)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.energy_agentforce_for_energy_tariff_comparison.htm&amp;language=en_US" target="_blank">Agentforce for Energy Tariff Comparison</a></td>

          </tr>
        </tbody>
      </table>