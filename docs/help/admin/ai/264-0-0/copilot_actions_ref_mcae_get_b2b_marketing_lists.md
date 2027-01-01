---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e82752f78d84ac30b679757358067f30c0af8fd52480ed19b4b2d99f8739e62a
title: Marketing | Get B2B Marketing Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_mcae_get_b2b_marketing_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_mcae_get_b2b_marketing_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 315ddaa074c2ccc12a9454a0761d35b7d7e237e9a397080887d8b4932f23888a
description: Retrieve all marketing program lists for a prospect. To retrieve all email preference center subscription lists, use the isPublic filter. To retrieve all nurture programs, use the isSalesforceVisible filter.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Get B2B Marketing Lists

Retrieve all marketing program lists for a prospect. To retrieve all email preference center subscription lists, use the isPublic filter. To retrieve all nurture programs, use the isSalesforceVisible filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d224696e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d224696e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d224696e77 d224696e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Account_Engagement_Get_B2B_Marketing_Lists</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">getB2BMarketingLists</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mcae_agentforce_setup.htm&amp;language=en_US" target="_blank">Use Account Engagement Actions in Agentforce</a></td></tr></tbody></table>

## Guidelines and Considerations

- Account Engagement actions return only 1,000 records, sorted by the most recently updated.

#### See Also

- [_Salesforce Help_: Using Agentforce with Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.mcae_agentforce_parent.htm&language=en_US)