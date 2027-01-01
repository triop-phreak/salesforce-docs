---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 753d0cbc47045e62c18486e4bad62bd8a51cec0f40d7b3f836bee504bce084b5
title: "Subagent: Collections Information and Query Support"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/agent_ref_collections_customer_assistance_topic_info_and_query_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_customer_assistance_topic_info_and_query_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06928d5c16a35299f2163f64b4077ab7c334a6a1e86d1f842877548126ce55b1
description: Help customers in getting their collection plans and provide relevant details about their collection plans. Also, use the data library to answer any general questions about collection plans.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Subagent: Collections Information and Query Support

Help customers in getting their collection plans and provide relevant details about their collection plans. Also, use the data library to answer any general questions about collection plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Financial Services Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6922e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6922e67 ">To get collection plan details and answer general queries related to
            Collections:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6922e67 ">
            <p>Collections and Recovery Specialist</p>
            <p>AND</p>
            <p>FSC Service OR FSC
              Sales</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Custom Permission Set created</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6922e67 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6922e67 ">Agentforce Service Agent User</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6922e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">CollectionsInformationAndQuerySupportASA</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_get_collection_plan_details_customer.htm&amp;language=en_US" target="_blank">Get Collection Plan Details by Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_get_collection_plans_customer.htm&amp;language=en_US" target="_blank">Get Collection Plans for Related Contact and
                  Parties</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_collections_answer_general_queries_customer.htm&amp;language=en_US" target="_blank">Answer Collections Queries</a></p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Utterances

- I want details of Collection Plan CP-029101
- Are there any pending dues for me?
- Are there any Collection Plans for me?
- I am not able to make payments now, are there any options available for me?