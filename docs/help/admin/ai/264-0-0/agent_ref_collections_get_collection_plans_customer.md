---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c72275ed975de2f8d6e112924e436e7cab293192eded65dba97ee4ac160bff1a
title: Collections and Recovery | Get Collection Plans for Related Contact and Parties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_collections_get_collection_plans_customer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_get_collection_plans_customer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2255dbb33e2cc884c16dae773b585360046d2caa88993b19b7449847830bfe2
description: Gets a specified number of collection plans associated with a customer's contact. If required, it checks linked financial accounts for additional collection plans until the limit is reached, compiles the details, and returns them to the customer.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Collections and Recovery | Get Collection Plans for Related Contact and Parties

Gets a specified number of collection plans associated with a customer's contact. If required, it checks linked financial accounts for additional collection plans until the limit is reached, compiles the details, and returns them to the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Financial Services Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83403e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83403e67 ">To get all the collection plans associated with a customer's contact:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83403e67 ">
            <p>Collections and Recovery Specialist</p>
            <p>AND</p>
            <p style="margin-bottom:0;">FSC Service OR FSC Sales</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83403e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83403e67 ">Agentforce Service Agent User</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetCollectionPlansForRelatedContactAndPartiesASA</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Get Collection Plans for Related Contact and Parties</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Verified Customer Contact ID,</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Collection Plans, Status Message</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>