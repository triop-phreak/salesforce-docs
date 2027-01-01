---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74a83b4707f65a0555edd7529261278c04e6157b11b9beb6ea31de4f9babf629
title: Marketing | Draft a Campaign Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_create_a_campaign_from_brief.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_a_campaign_from_brief.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f9bc11976548945bfce36f03bb88e50bccc2ee81fe55c714d99c4a586335bb0
description: Creates a campaign preview that is generated as part of the brief. The action creates a series of campaign messages, or steps, such as email or SMS. Use in conjunction with the Save Campaign action.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Marketing | Draft a Campaign Preview

Creates a campaign preview that is generated as part of the brief. The action creates a series of campaign messages, or steps, such as email or SMS. Use in conjunction with the Save Campaign action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Sales, Einstein for Service, or Einstein Platform add-ons, and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d182662e76">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182662e79">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d182662e76 d182662e79 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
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

            <td class="slds-cell-wrap" style="vertical-align:top;">GenerateCampaignFromBrief</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Marketing Cloud: Draft a Campaign
                Preview</p>
              <p style="margin-bottom:0;">(generateCampaignFromBrief)</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_einstein.htm&amp;type=5&amp;language=en_US" target="_blank">
                <u>Enable AI Features in
                  Marketing Cloud </u>
              </a>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

- This action is intended for use only in Marketing Cloud campaigns.
- A brief can be associated with only one campaign.
- You can create a campaign from a manually created brief.
- Campaign preview messages, or steps, are drafted based on the campaign brief.
- To create a draft segment with the campaign, enable Einstein Segment Creation.