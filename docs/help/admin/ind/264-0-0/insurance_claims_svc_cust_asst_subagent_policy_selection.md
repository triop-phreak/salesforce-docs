---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0909af46364ac4a888ac222805f730230d9cf412b72a93b907cf051d0d080af
title: "Subagent: Policy Selection"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_subagent_policy_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_policy_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f26afe28406908e5d38eac654b30188c4bfbe046453ff0b4f3d81e6ad5c83fd
description: Looks up the verified policyholder's account and prompts them to select the policy to file a claim for.
products:
  - Financial Services
release: "264"
---
# Subagent: Policy Selection

Looks up the verified policyholder's account and prompts them to select the policy to file a claim for.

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

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>PolicySelection</code></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_account_for_verified_contact.htm&amp;type=5&amp;language=en_US" target="_blank">Get Account for Verified Contact</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;type=5&amp;language=en_US" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_insurance_policies.htm&amp;type=5&amp;language=en_US" target="_blank">Get Insurance Policies</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_insurance_claims.htm&amp;type=5&amp;language=en_US" target="_blank">Get Insurance Claims</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_policy_participants.htm&amp;type=5&amp;language=en_US" target="_blank">Get Policy Participants</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_policy_assets.htm&amp;type=5&amp;language=en_US" target="_blank">Get Policy Assets</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_policy_coverages.htm&amp;type=5&amp;language=en_US" target="_blank">Get Policy Coverages</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&amp;release=264.0.0&amp;type=5" title="Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.">Set Up Claims Service Customer Assistance Agent</a></td>

          </tr>
        </tbody>
      </table>