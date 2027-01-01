---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf7d5af5af4475c1b6dd293f8418e1c087c35d2e033dbf3f8bc0e34670616587
title: Generate Proof of Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_generate_proof_of_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_generate_proof_of_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27450455f54ba5d8ff98de2c853df51a39b13b3f1cee30c9ad8a805fd8891e25
description: "Use the Agentforce for Financial Services: Insurance Service Assistance to generate a proof of insurance document and attach it to a policy."
products:
  - Financial Services
release: "264"
---
# Generate Proof of Insurance

Use the Agentforce for Financial Services: Insurance Service Assistance to generate a proof of insurance document and attach it to a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40359e75">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40359e75 ">To interact with the Insurance Service Assistance agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40359e75 ">
              <p>FSC Insurance permission set</p>
              <p>AND</p>
              <p>Prompt Template User permission
                set</p>
              <p>AND</p>
              <p>Run Flows permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access to the Insurance Service
                Assistance agent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40359e75 ">To generate proof of insurance documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40359e75 ">
              <p>Industry Service Excellence</p>
              <p>Omnistudio User or OmniStudio Admin</p>
              <p style="margin-bottom:0;">DocGen User or DocGen Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

After they're generated, proof of insurance documents are available in the **Notes & Attachments** section of a policy record.

1. From any page, click the Agentforce icon to launch the agent.
2. Ask the agent questions such as these:
    
    Generate proof of insurance for account John Doe.
    
    Please create proof of insurance for account John Doe.
3. Select a policy from the list presented by the agent and click **Submit**.
4. Review the list of assets associated with the policy and click **Submit**.
5. Review the list of policy participants and click **Submit**.
6. When the agent finishes creating the proof of insurance, select the link that's displayed to view the document on the corresponding policy record.
    
    Select the **Details** tab then **Notes & Attachments**.