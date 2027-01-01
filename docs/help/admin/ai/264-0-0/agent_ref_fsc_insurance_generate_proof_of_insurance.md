---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 048f107d7d866c3e1d7816bed9f50de92fc8e7b52291f876c15451afeaf25f26
title: Insurance | Generate Proof of Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_fsc_insurance_generate_proof_of_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_insurance_generate_proof_of_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f90fea7efe1fa04f0a0d5f1ded065bf57638995ac73dc4387815b865f4312272
description: Generates a proof of insurance document and attaches it to a policy.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Insurance | Generate Proof of Insurance

Generates a proof of insurance document and attaches it to a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19935e77">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">To use Financial Services Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">
            <p>Financial Services Cloud Extension</p>
            <p>OR</p>
            <p>FSC Foundation</p>
            <p>OR</p>
            <p>FSC
              Sales</p>
            <p style="margin-bottom:0;">OR</p>
            <p style="margin-bottom:0;">FSC Service</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">To use Insurance Service Assistance:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">Einstein for Financial Services user permission</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">&nbsp;</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">To generate proof of insurance documents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19935e77 ">
            <p>Industry Service Excellence</p>
            <p>AND</p>
            <p>Omnistudio User or OmniStudio Admin</p>
            <p style="margin-bottom:0;">DocGen User or DocGen Designer</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d19935e77 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GenerateProofOfInsurance</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_agent_intro_fsc.htm&amp;language=en_US" target="_blank">Agentforce for Financial Services: Insurance Service Assistance</a></td></tr></tbody></table>

## Guidelines and Considerations

See [Considerations for Agentforce for Financial Services: Insurance Service Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_summarization_considerations.htm&language=en_US)