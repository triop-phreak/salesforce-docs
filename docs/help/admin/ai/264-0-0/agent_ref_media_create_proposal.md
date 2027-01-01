---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38e677d31444d2ef6a210c5d37f5a905e3b76096f9b420133e7688a0fcf84603
title: Media | Create Media Proposal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_media_create_proposal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_create_proposal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ca8c61dd27a9b906b12690c4de76c73dcbfc02b905c9c41d8b0cae77782ec8
description: Creates a quote and an ad quote for a media proposal, and adds media products for the proposal. The proposal is associated with the opportunity of the advertisement campaign that the proposal is for. The proposal includes key details such as budget, start and end dates, and price book. For proposal products, details such as price book, quantity, and start and end dates are added.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Media | Create Media Proposal

Creates a quote and an ad quote for a media proposal, and adds media products for the proposal. The proposal is associated with the opportunity of the advertisement campaign that the proposal is for. The proposal includes key details such as budget, start and end dates, and price book. For proposal products, details such as price book, quantity, and start and end dates are added.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>r Editions with the Agentforce for Media add-on or included in Agentforce 1 Media Edition. Requires each user to have the Agentforce for Media add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126604e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126604e70 ">To run flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126604e70 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126604e70 ">To create media proposals:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126604e70 ">Media Cloud Base User permission set</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d126604e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateMediaProposal</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Create Media Proposal (media_opp_flows__CreateMediaProposal)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

- If a user doesn't provide the required details such opportunity, price book, start and end dates, and proposal name, the action doesn't create a proposal.
- If a user doesn't provide the product and quantity, the action doesn't add media products to the proposal.
- If a user provides the name of price book that isn't available, the action doesn't create a proposal.

#### See Also

- [Agentforce for Media](https://help.salesforce.com/s/articleView?id=ind.media_agentforce.htm&language=en_US)