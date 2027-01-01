---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a78bf786d6c12d7eca2e0cec62ba45b303fbc524f04a559cfb3f860d673826e6
title: Connect the Course Operations Agent to Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_course_channel_canvas_in_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_course_channel_canvas_in_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d25032070d3c51db5366daef7f0ca8d3db51f2aa8ae40e6a17403ecf4d23110
description: Bring collaboration, course management, and student support into Slack. Faculty can interact with the Course Operations Agent without switching applications.
products:
  - Education
release: "264"
---
# Connect the Course Operations Agent to Slack

Bring collaboration, course management, and student support into Slack. Faculty can interact with the Course Operations Agent without switching applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Slack, and the applicable Agentforce add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65841e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65841e71 ">To integrate the Course Operations agent with Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65841e71 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Agentforce Default Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start, [set up the Course Operations Agent](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_operations_topics_in_agentforce.htm&release=264.0.0&type=5 "Configure a Course Operations Agent that assists faculty to manage courses, engage with students and teaching assistants, identify at-risk students, and coordinate student support.").

1. [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack).
2. Sign your Slack user into Salesforce from Slack.
    1. Log in to your Slack workspace.
    2. From the sidebar, click **Sign in to your Salesforce**.
    3. Click **Continue**.
    4. Click **Continue to Salesforce**.
    5. Enter your admin login credentials.
    6. Click **Login**, and then click **Allow**.
3. To set up Salesforce record channels, update the Slack Integration User permission set. See [How Salesforce Channels Work](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_channels_setup.htm&language=en_US&type=5#slack_salesforce_channels_setup__how_works).
    1. From Setup, find and select **Permission Sets**.
    2. Click **Slack Integration User**, and then click **System Permissions**.
    3. Click **Edit**, and then select **Enabled** for Access Education Cloud Objects.
    4. Save your changes.
    5. From the Slack Integration User permissions set, click **Object Settings**.
    6. Select **Course Offerings**, and then click **Edit**.
    7. Select **Enabled** for the appropriate access.
    8. Make sure that the Record Alert object is enabled for the appropriate access.
    9. Save your changes.
4. Select objects that can use Slack channels in Salesforce.
    1. From Setup, find and select **Slack Channels for Records**.
    2. Click **\+ Add Objects**.
    3. Select **Course Offering** and **Record Alert**.
    4. Click **Add Object**.
5. [Install the Slack connected app](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#connect-salesforce-and-slack).
6. [Add the Course Operations agent to Slack](https://slack.com/help/articles/36218109305875-Set-up-and-manage-Agentforce-in-Slack#add-an-agent-to-slack).

After the agent creates a course offering channel, it adds course offering participants and the faculty member to it. If you don’t create employee records for faculty, the agent doesn’t add the faculty member. In that case, the channel admin [adds the faculty member to the channel](https://slack.com/help/articles/201980108-Add-people-to-a-channel#desktop-1) manually.

To use the agent in the course offering or record alert channels directly, add it to the channel. Then mention the agent in a message to start a conversation.