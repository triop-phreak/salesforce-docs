---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1b76ba21975fa5925e21da19eeb4212d4c6c7e5ff09904ed9baeaa216b0d9c0
title: Show Research Profile Cards in Slack in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_show_research_profile_cards_in_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_show_research_profile_cards_in_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29d6ef165304d800c0217e3c059c4684da8ec85b74338348f24e9ac3333d7aba
description: The Party Philanthropic Research Profile Canvas Management subagent creates the Research Profile Summary canvas in Slack. To show research profile record cards on the canvas, add your org’s domain URL to the Create Slack Canvas Layout for Party Philanthropic Research Profile prompt template.
products:
  - Nonprofit
release: "264"
---
# Show Research Profile Cards in Slack in Nonprofit

The Party Philanthropic Research Profile Canvas Management subagent creates the Research Profile Summary canvas in Slack. To show research profile record cards on the canvas, add your org’s domain URL to the Create Slack Canvas Layout for Party Philanthropic Research Profile prompt template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the applicable Agentforce add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the applicable Agentforce add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22280e94">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22280e94 ">To configure prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22280e94 ">
              <p>Fundraising_Admin permission set group</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and select **Prompt Builder**.
2. Under Prompt Templates, select **Create Slack Canvas Layout for Party Philanthropic Research Profile**.
3. Click **Save As**, and then click **Save as a New Version**.
4. Scroll to the end of the prompt and find !\[ResearchProfile\](https://help.salesforce.com/%7B!$Input:ResearchProfile.Id%7D).
5. Add your org’s domain URL to /{!$Input:ResearchProfile.Id}. For example, !\[ResearchProfile\](https://my.demo.com/lightning/{!$Input:ResearchProfile.Id}).
6. Save and activate the prompt template.