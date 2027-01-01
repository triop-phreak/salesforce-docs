---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ace115d5996f10398dde6194230ab150fd939565c4d0b7c62a5e79670d75d7a
title: Marketing | Select Journey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mktg_journey_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mktg_journey_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a70d58026abf1957912a9c7f20c3a32713c3850bc164460f7e884e4d77db746
description: Chooses the optimal journey for each subscriber to maximize message engagement.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Select Journey

Chooses the optimal journey for each subscriber to maximize message engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons, and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud Next and Marketing Cloud Engagement+.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d75101e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d75101e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d75101e67 d75101e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">selectJourney</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Marketing Cloud: Select Journey</p>
              <p style="margin-bottom:0;">(selectJourney)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg_admin_setup_einstein.htm&amp;language=en_US" target="_blank">
                <u>Enable AI Features in Marketing Cloud Next</u>
              </a>
            </td>

          </tr>
        </tbody>
      </table>

## Journey Selection with a Prompt Template

This action calls the Journey Decisioning Selection prompt template. This template executes a flow that creates a data extension containing the subscribers, sorted into the optimal journeys to use in Journey Builder in Marketing Cloud Engagement.

## Considerations

- This action is intended for use only in Marketing Cloud journeys.
- For additional details, see [Considerations for the Journey Decisioning Agent](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_journey_decisioning_considerations.htm&type=5&language=en_US).