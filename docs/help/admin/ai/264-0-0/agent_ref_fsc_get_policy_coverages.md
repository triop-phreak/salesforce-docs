---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fd1c6bca231fd9a53259c8337b6de90edcad2e5387831c33bb568ff5ab61533
title: Insurance | Get Policy Coverages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_fsc_get_policy_coverages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_get_policy_coverages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d91f626369da505af39062b2b9bacadb51e2936afb440bd091136caa973ca03f
description: Get the coverages for a policyholder's insurance policy to use during claim intake or review.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Insurance | Get Policy Coverages

Get the coverages for a policyholder's insurance policy to use during claim intake or review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62680e77">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d62680e77 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetPolicyCoverages</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up the Claims Service Customer Assistance Agent</a></td></tr></tbody></table>

## Guidelines and Considerations

See [Considerations for Claims Service Customer Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_svc_cust_asst_considerations.htm&type=5&language=en_US).