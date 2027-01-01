---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 650a98b047766cdc515c5ae60036dcccfa489e2e5d77b5688076446724b53a44
title: Create Research Profiles and Research Profile Canvases in Slack in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_create_research_profile_canvas_in_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_research_profile_canvas_in_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dae34a75cd8eaf2c3486f5a9cfc6ae852a29d8abd71e0a7f203536a8307a6d65
description: Integrate Philanthropic Research Topics in Agentforce with Slack. Create party philanthropic research profiles, research requests, and research profile canvases.
products:
  - Education Cloud
release: "264"
---
# Create Research Profiles and Research Profile Canvases in Slack in Education

Integrate Philanthropic Research Topics in Agentforce with Slack. Create party philanthropic research profiles, research requests, and research profile canvases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Slack and the applicable Agentforce add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Slack and the applicable Agentforce add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156302e94">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156302e94 ">To integrate Philanthropic Research Topics in Agentforce with Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156302e94 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
              <p>AND</p>
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Agentforce Default Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start, [set up Philanthropic Research Topics in Agentforce](https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_set_up_philanthropic_research_topics_in_agentforce.htm&release=264.0.0&type=5 "Use Philanthropic Research Topics in Agentforce to get insights into philanthropic and wealth data, answer questions about prospects, and create party philanthropic research profiles, research request cases, and research profile canvases in Slack.").

1. [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).
2. Sign your Slack user into Salesforce from Slack.
    1. Sign in to your Slack workspace.
    2. From the sidebar, click **Sign in to your Salesforce**.
    3. Click **Continue**.
    4. Click **Continue to Salesforce**.
    5. Enter your admin login credentials.
    6. Click **Login** and then click **Allow**.
3. [Install the Slack connected app](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#connect-salesforce-and-slack).
4. [Add the Philanthropic Research agent to Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#add-an-agent-to-slack).