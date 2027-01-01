---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 701d5d2800b821486491cd9ebd3e786431cf88b135e1da834049203e3d696185
title: "Subagent: FNOL Review and Claim Creation"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claims_svc_cust_asst_subagent_fnol_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_subagent_fnol_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee6ebf06a94eceeb96a461d0030da7cb62622112b597f92e154f78741526b0d
description: Shows the policyholder a summary of reported details and creates the claim record after the policyholder confirms the details.
products:
  - Financial Services
release: "264"
---
# Subagent: FNOL Review and Claim Creation

Shows the policyholder a summary of reported details and creates the claim record after the policyholder confirms the details.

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

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>FNOLReview</code></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;type=5&amp;language=en_US" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_validate_claim_dates.htm&amp;type=5&amp;language=en_US" target="_blank">Validate Claim Dates</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_insurance_claim.htm&amp;type=5&amp;language=en_US" target="_blank">Create Insurance Claim</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_case.htm&amp;type=5&amp;language=en_US" target="_blank">Create Case</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&amp;release=264.0.0&amp;type=5" title="Use the Claims Service Customer Assistance template to create an agent that files a claim for a policyholder.">Set Up Claims Service Customer Assistance Agent</a></td>

          </tr>
        </tbody>
      </table>