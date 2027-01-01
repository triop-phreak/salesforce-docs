---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09fe36d2dd04a234e818d0174a82373356fd7b5f5f149b1c7a161bb81f85ecc1
title: Show Research Profile Cards in Slack in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_show_research_profile_cards_in_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_show_research_profile_cards_in_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f389739001414c1fd6f259bcf296c64bb5e57c5db0883742f8158fab199eb07
description: The Party Philanthropic Research Profile Canvas Management subagent creates the Research Profile Summary canvas in Slack. To show research profile record cards on the canvas, add your org’s domain URL to the Create Slack Canvas Layout for Party Philanthropic Research Profile prompt template.
products:
  - Education Cloud
release: "264"
---
# Show Research Profile Cards in Slack in Education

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136151e94">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136151e94 ">To configure prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136151e94 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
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