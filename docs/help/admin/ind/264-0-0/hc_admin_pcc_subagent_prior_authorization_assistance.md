---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4809ed8ba4aa578be387fe85c2c95062b4ce28ca05ba036740b783fe7611c2d
title: "Subagent: Prior Authorization Assistance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_subagent_prior_authorization_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_subagent_prior_authorization_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b2e40e90557519497b58f23e9b78634a18cdfafe2fff6fcfaeaa6b0e79a4f15
description: Handles all inquiries about a member's healthcare prior authorizations including prior authorization status, care request details, prior authorization summaries, approval or denial outcomes, and prior authorization history.
products:
  - Health
release: "264"
---
# Subagent: Prior Authorization Assistance

Handles all inquiries about a member's healthcare prior authorizations including prior authorization status, care request details, prior authorization summaries, approval or denial outcomes, and prior authorization history.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">PriorAuthorizationAssistance</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_member.htm&amp;language=en_US" target="_blank">Find Member</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_fetch_prior_authorization.htm&amp;language=en_US" target="_blank">Fetch Prior Authorization</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_prior_authorization_summary.htm&amp;language=en_US" target="_blank">Get Prior Authorization Summary</a></p>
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

- "Find prior authorizations for Mary Smith, DOB 11/19/1957."
    - “Show me a summary of the returned record for PA-101.”
- “What’s the status of the prior authorizations submitted in January for member ID 54321?”