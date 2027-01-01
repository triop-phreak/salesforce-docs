---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90879cb13ebfeeffeabe4bd49b6c41785c435027378dbecdb5710723d285cc61
title: Use the Manage Gift Commitments Subagent in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_use_the_manage_gift_commitments_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_use_the_manage_gift_commitments_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02a7e06c0e96b62c0b14df6087053d21c4259710ebed568714eb0e36ae4b695f
description: After you set up the Donor Support agent, donors can access the agent from your Experience Cloud site donor portal.
products:
  - Education Cloud
release: "264"
---
# Use the Manage Gift Commitments Subagent in Education

After you set up the Donor Support agent, donors can access the agent from your Experience Cloud site donor portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on license, where Fundraising is enabled. Requires each user to have the Agentforce or Einstein add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13533e72">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13533e72 ">To set up and use an AI agent for Nonprofit Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13533e72 ">
            <p>Manage Agentforce Employee Agents</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage AI Agents</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13533e72 ">To use the Donor Support Agent in Experience Cloud</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13533e72 ">
            <p>FundraisingExperienceCloud</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Manage Donations with Agentforce in
              Experience Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

With the Manage Gift Commitments subagent, a donor can use the agent to accomplish these tasks.

- Pause a recurring gift commitment
- Resume a paused recurring gift commitment
- Permanently close a recurring gift commitment
- Change the amount of a recurring gift commitment

Here are some examples of requests that a donor can use with the agent.

 
| Request Example | Result |
| --- | --- |
| Can I see my donations? | The agent returns the name, status, and schedule type of the active recurring gift commitment for the user’s account and asks if the user would like to proceed with managing the commitment and if yes, what action they’d like to take. |
| Pause | The agent asks for the start date for the pause, and if applicable, the end date. |
| Start pause today and pause for 3 months | The agent returns confirmation that the recurring donation is paused starting today and resumes at the end of three months. The agent asks the user to confirm this result is correct. |
| Cancel my recurring donation | The agent returns the name, status, and schedule type of the active recurring gift commitment for the user’s account and asks if the user would like to proceed with canceling this commitment. |
| Change the amount of my monthly donation | The agent returns the name, status, and schedule type of the active recurring gift commitment for the user’s account and asks if the user would like to proceed with changing the amount of this monthly commitment. |

SEE ALSO:

- [Test Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&language=en_US)