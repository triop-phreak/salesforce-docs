---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26429d3b97f1e241590cdd206764845132b3f1e3ff3be0b2c397d4c9416b41b1
title: Media | Find Media Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_media_find_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_find_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19524e616e1510b06e245db96f24509f3d3f5283655c55658a8ed83d1dac3376
description: Gets a list of opportunities for an advertiser or agency account.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Media | Find Media Opportunity

Gets a list of opportunities for an advertiser or agency account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>r Editions with the Agentforce for Media add-on or included in Agentforce 1 Media Edition. Requires each user to have the Agentforce for Media add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38289e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38289e70 ">To run flows:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38289e70 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38289e70 ">To find media opportunities:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38289e70 ">Media Cloud Base User permission set</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d38289e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">FindMediaOpportunities</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Find or Create Media Opportunity (media_opp_flows__FindOrCreateMediaOpp)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Guidelines and Considerations

- If a user provides the name of an account that isn't available, the action can't get an opportunity list.

#### See Also

- [Agentforce for Media](https://help.salesforce.com/s/articleView?id=ind.media_agentforce.htm&language=en_US)