---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4d432383a4d4233e87e703c0c93da9bd53be9e4a601313aae2453279304a718
title: IT Service | Post Swarming Summary to Feed Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_it_srvcs_postswarmngsummarytofeeditem.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_postswarmngsummarytofeeditem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c46ca3206756b8c79b3a3341306691bbe6c858837f79176496a01a0036c108d
description: Posts the swarming summary of a Slack channel as a new feed item to the Chatter feed for a target record such as an incident or a problem. Key information from other channels is documented in the context of a record, becomes easily accessible to stakeholders, and can be used as the grounding data for other agent actions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# IT Service | Post Swarming Summary to Feed Item

Posts the swarming summary of a Slack channel as a new feed item to the Chatter feed for a target record such as an incident or a problem. Key information from other channels is documented in the context of a record, becomes easily accessible to stakeholders, and can be used as the grounding data for other agent actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition with Agentforce for Service add-on license. Requires each user to have the Agentforce for IT Service Desk add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d66113e61">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66113e64">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d66113e61 d66113e64 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">PostSwarmingSummaryToFeedItem</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Post Swarming Summary To Feed Item</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>