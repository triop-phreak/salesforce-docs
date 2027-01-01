---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1113d54a0da03e2a8542e54f0683fadcc37633eb57f3f37b1e69a12938610104
title: "Subagent: Claim Service Assistance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_agent_topic_claim_service_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_claim_service_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d82597f26eaf091871be56ad10a7cde4ff711c8c65a72ebdd8253d878b7e46d4
description: Resolve member and provider queries about claims.
products:
  - Health
release: "264"
---
# Subagent: Claim Service Assistance

Resolve member and provider queries about claims.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">ClaimServiceAssistance</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_claim.htm&amp;language=en_US" target="_blank">Find Claim</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_claim_summary.htm&amp;language=en_US" target="_blank">Get Claim Summary</a></p>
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

- "Find claim 123456 and summarize."
- "Find the patient's responsibility for claim 12345."
- “Get claim details for member ID 54321 for the knee replacement on October 12, 2025."