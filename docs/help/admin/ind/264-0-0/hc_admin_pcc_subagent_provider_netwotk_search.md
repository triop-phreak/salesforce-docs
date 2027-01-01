---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 730da50251c4570e50b9057aa9deda86ca32f5b614713096c9e05e75b72ca4fc
title: "Subagent: Provider Network Search"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_subagent_provider_netwotk_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_provider_netwotk_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50486d990fc1acc71eb298f65f9f84a2f06b9e5f4d4ada778d5335a99aad9971
description: Handles finding providers and comparing networks to see if a provider is in or out of network for a specific member.
products:
  - Health
release: "264"
---
# Subagent: Provider Network Search

Handles finding providers and comparing networks to see if a provider is in or out of network for a specific member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud Add-on license</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ProviderNtwkSearch</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_provider_npi.htm&amp;language=en_US" target="_blank">Get Provider NPI</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_hc_execute_generic_emr_request.htm&amp;language=en_US" target="_blank">Execute Generic EMR Request</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_gen_prvd_srch_payload.htm&amp;language=en_US" target="_blank">Generate Provider Directory Search Payload</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&amp;release=264.0.0&amp;type=5" title="To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.">Set Up Agentforce for
                Payer Contact Center</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Get Provider Network details for Provider NPI: 1234567899"
- "Get Provider details for Provider NPI: 1234567899"