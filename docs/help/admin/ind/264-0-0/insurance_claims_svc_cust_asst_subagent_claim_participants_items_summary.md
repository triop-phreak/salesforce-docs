---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 692d045970e891576797876ba8a15887dfdd65baa215aa8909f52560b8a1f9ad
title: "Subagent: Claim Participants, Items, and Summary"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_subagent_claim_participants_items_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_claim_participants_items_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9387610a876b8c97465dcae02aacced9d1e80a4cafaf6c32c1a8f2f082d5605
description: Adds the claim participants and items that the policyholder provides, sends a claim summary email, and offers a callback before ending the call.
products:
  - Financial Services
release: "264"
---
# Subagent: Claim Participants, Items, and Summary

Adds the claim participants and items that the policyholder provides, sends a claim summary email, and offers a callback before ending the call.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>ClaimParticipantsItemsAndSummary</code></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;type=5&amp;language=en_US" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_claim_participant.htm&amp;type=5&amp;language=en_US" target="_blank">Create Claim Participant</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_claim_item.htm&amp;type=5&amp;language=en_US" target="_blank">Create Claim Item</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_draft_claim_summary_email.htm&amp;type=5&amp;language=en_US" target="_blank">Claim Creation Summary Email</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_send_claim_email.htm&amp;type=5&amp;language=en_US" target="_blank">Send Claim Email</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_case.htm&amp;type=5&amp;language=en_US" target="_blank">Create Case</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&amp;release=264.0.0&amp;type=5" title="Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.">Set Up Claims Service Customer Assistance Agent</a></td>

          </tr>
        </tbody>
      </table>