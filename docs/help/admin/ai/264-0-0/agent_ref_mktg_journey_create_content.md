---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aec44e234eea2cca4e84eb06ab69160eaad7a03ae7744baae5f5eaea587084f4
title: Marketing | Create Journey Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mktg_journey_create_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mktg_journey_create_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e07c79daa53550b0c43d6507f4425a2f9e40a6e244e6f16437aed13209a03b
description: Creates marketing content that's tailored for each customer in a journey using the Journey Decisioning agent template.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Create Journey Content

Creates marketing content that's tailored for each customer in a journey using the Journey Decisioning agent template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons, and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud Next and Marketing Cloud Engagement+.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d147695e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d147695e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d147695e67 d147695e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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

            <td class="slds-cell-wrap" style="vertical-align:top;">createJourneyContent</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Marketing Cloud: Create Journey Content</p>
              <p style="margin-bottom:0;">(createJourneyContent)</p>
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

This action calls the Journey Decisioning Content prompt template. This template executes a flow that creates a data extension containing the customized message content to use in Journey Builder in Marketing Cloud Engagement.

## Considerations

- This action is intended for use only in Marketing Cloud journeys.
- For additional details, see [Considerations for the Campaign Creation Agent](https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_campaign_creation_considerations.htm&type=5&language=en_US).